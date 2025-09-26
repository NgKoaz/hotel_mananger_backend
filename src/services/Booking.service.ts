import { AppDataSource } from "../data-source";
import { Booking } from "../entities/Booking";
import { User } from "../entities/User";
import { PaymentStatus } from "../entities/PaymentStatus";
import { BookingStatus } from "../entities/BookingStatus";
import { SingletonService } from "../decorators/service.decorator";
import { Addon } from "../entities/Addon";
import { BookingStatusEnum } from "../enums/BookingStatus.enum";
import { Room } from "../entities/Room";
import { Column, DeepPartial, In, IsNull } from "typeorm";
import { BookingItem } from "../entities/BookingItem";
import { BookingItemTypeEnum } from "../enums/BookingItemType.enum";
import { RoomType } from "../entities/RoomType";
import { PaymentDiscount } from "../entities/PaymentDiscount";
import { Payment } from "../entities/Payment";
import { Discount } from "../entities/Discount";
import { PaymentStatusEnum } from "../enums/PaymentStatus.enum";
import { Guest } from "../entities/Guest";


type OccupiedTime = { checkinDate: Date; checkoutDate: Date };

@SingletonService()
export class BookingService {

    private bookingRepo = AppDataSource.getRepository(Booking);
    private bookingStatusRepo = AppDataSource.getRepository(BookingStatus);
    private bookingItemRepo = AppDataSource.getRepository(BookingItem);
    private roomTypeRepo = AppDataSource.getRepository(RoomType);
    private discountRepo = AppDataSource.getRepository(Discount);
    private paymentRepo = AppDataSource.getRepository(Payment);
    private roomRepo = AppDataSource.getRepository(Room);
    private addonRepo = AppDataSource.getRepository(Addon);

    CLEANUP_HOURS = 2;

    isOverlap(aStart: Date, aEnd: Date, bStart: Date, bEnd: Date) {
        // thêm thời gian dọn dẹp
        const bufferStart = new Date(aStart);
        const bufferEnd = new Date(aEnd);
        bufferStart.setHours(bufferStart.getHours() - this.CLEANUP_HOURS);
        bufferEnd.setHours(bufferEnd.getHours() + this.CLEANUP_HOURS);
    
        return bufferStart < bEnd && bStart < bufferEnd;
    }
    // CREATE
    async create(guestData: Partial<Guest> | null, bookingData: {
        userId: number;
        checkinDate: string | Date;
        checkoutDate: string | Date;
        numChildren: number;
        numAdults: number;
        roomIds: number[];
        addons?: { id: number; quantity: number }[];
        discounts?: number[];
    }): Promise<Booking> {    
        return await AppDataSource.manager.transaction(async manager => {
            const bookingStatuses = await this.bookingStatusRepo.find({});
            const activeStatusIds = bookingStatuses
                .filter(bs => !["Checked-out", "Cancelled", "No-show"].includes(bs.name))
                .map(bs => bs.id);   
            const bookings = await this.bookingRepo.find({
                where: {
                    bookingStatusId: In(activeStatusIds)
                }
            });
            const bookingItems = await this.bookingItemRepo.find({
                where: {
                  bookingId: In(bookings.map(b => b.id)),
                  itemId: In(bookingData.roomIds),
                  itemTypeId: BookingItemTypeEnum.Room
                }
            });

            const rooms = await this.roomRepo.find({ 
                where: { 
                    isDeleted: false, 
                    id: In(bookingData.roomIds) 
                } 
            });
            if (rooms.length != bookingData.roomIds.length) 
                throw new Error(`Có vài phòng không tồn tại.`)
            
            const mapOccupiedRoomTimes: Record<number, OccupiedTime[]> = {};
            bookings.forEach(booking => {
                const filteredBItems = bookingItems.filter(bi => bi.bookingId === booking.id);
                filteredBItems.forEach(item => {
                    if (!mapOccupiedRoomTimes[item.itemId]) {
                        mapOccupiedRoomTimes[item.itemId] = [];
                    }
                    (mapOccupiedRoomTimes[item.itemId] ??= []).push({
                        checkinDate: booking.checkinDate!,
                        checkoutDate: booking.checkoutDate!,
                    });
                });
            });

            const newCheckin = new Date(bookingData.checkinDate);
            const newCheckout = new Date(bookingData.checkoutDate);
    
            const unavailableRooms: number[] = [];
            bookingData.roomIds.forEach(roomId => {
                const occupiedTimes = mapOccupiedRoomTimes[roomId] ?? [];
                const isOccupied = occupiedTimes.some(time =>
                    this.isOverlap(time.checkinDate, time.checkoutDate, newCheckin, newCheckout)
                );
                if (isOccupied) unavailableRooms.push(roomId);
            });
    
            if (unavailableRooms.length > 0) {
                throw new Error(`Phòng ${unavailableRooms.join(", ")} đã có booking trong khoảng thời gian này.`);
            }

            // 2. Create Booking
            let guest = null
            if (guestData) {
                guest = manager.create(Guest, {
                    firstName: guestData.firstName || "",
                    lastName: guestData.lastName || "",
                    phone: guestData.phone || "",
                    email: guestData.email || "",
                  });
                guest = await manager.save(guest);
            }

            const roomTypes = await this.roomTypeRepo.find({
                where: { 
                    isDeleted: false
                }
            });
            const bookingDataPartial: DeepPartial<Booking> = {
                userId: bookingData.userId,
                checkinDate: new Date(bookingData.checkinDate),
                checkoutDate: new Date(bookingData.checkoutDate),
                numChildren: bookingData.numChildren,
                numAdults: bookingData.numAdults,
                bookingStatusId: BookingStatusEnum.PENDING,
            };
              
            if (guest) {
                bookingDataPartial.guestId = guest.id; 
            }
              
            const booking = manager.create(Booking, bookingDataPartial);
            const savedBooking = await manager.save(booking);
            const bookingId = savedBooking.id;
            let cost = 0;
            let discountedAmount = 0;

            // 3. Insert booking room items
            for (const roomId of bookingData.roomIds) {
                const room = rooms.find(r => r.id == roomId);
                if (!room) throw new Error(`Room ${roomId} not found`);

                const roomType = roomTypes.find(rt => rt.id == room?.roomTypeId);
                const bookingRoomItem = manager.create(BookingItem, {
                    bookingId: bookingId,
                    unitPrice: roomType!.basePrice,
                    quantity: 1,
                    itemTypeId: BookingItemTypeEnum.Room,
                    itemId: roomId,
                });
                cost += roomType!.basePrice;
                await manager.save(bookingRoomItem);
            }

            // 4. Insert booking addon items
            const addons = await this.addonRepo.find();
            console.log(bookingData.addons ?? []);
            for (const addonObj of bookingData.addons ?? []) {
                const addon = addons.find(a => a.id == addonObj.id);
                if (!addon) throw new Error(`Addon ${addonObj.id} not found`);

                const bookingItemAddon = manager.create(BookingItem, {
                    bookingId: bookingId,
                    unitPrice: addon.basePrice,
                    quantity: addonObj.quantity,
                    itemTypeId: BookingItemTypeEnum.Addon,
                    itemId: addonObj.id,
                }); 
                cost += addon.basePrice * addonObj.quantity;
                await manager.save(bookingItemAddon);
            }
            
            // 5. Insert payment
            const newPayment = manager.create(Payment, {
                bookingId: bookingId,
                bookingAmount: cost,
                addingFeeAmount: 0,
                refundedAmount: 0,
                paidAmount: 0,
                paymentStatusId: PaymentStatusEnum.Unpaid,
            }); 
            const payment = await manager.save(newPayment);

            // 6. Insert Payment-Discount 
            const discounts = await this.discountRepo.find({
                where: {
                    id: In(bookingData.discounts ?? []),
                }
            })
            for (const discountId of bookingData.discounts ?? []) {
                const discount = discounts.find(d => d.id == discountId)
                if (!discount)
                    throw new Error(`Discount ${discountId} not found`);

                if (discount.minOrderAmount > cost)
                    throw new Error(`Min Amount = ${discount.minOrderAmount}, Discount Code = ${discount.code}.`);

                let amount: number = discount.maxAmount || 0;
                if (discount.percent) {
                    amount = (cost * discount.percent) / 100;
                    if (discount.maxAmount && amount > discount.maxAmount) {
                        amount = discount.maxAmount;
                    }
                }
                amount = Math.floor(amount); 
                discountedAmount = Math.floor(Number(discountedAmount) + amount);      

                const paymentDiscount = manager.create(PaymentDiscount, {
                        paymentId: payment.id,                
                        discountId: discountId
                    }
                );
                await manager.save(paymentDiscount);
            }

            // 7. Calculate payment
            payment.bookingAmount -= discountedAmount;
            this.paymentRepo.save(payment);

            return booking;
        });
    }

    // UPDATE
    async update(id: number, data: Partial<Booking>): Promise<Booking> {
        return await AppDataSource.manager.transaction(async manager => {
            const booking = await manager.findOne(Booking, { where: { id } });
            const payment = await manager.findOne(Payment, { where: { bookingId: id } });
            if (!booking || !payment) throw new Error("Booking not found");

            if (data.bookingStatusId) {
                const newStatus = data.bookingStatusId as BookingStatusEnum;
                if (newStatus == BookingStatusEnum.CHECKED_IN) {
                    booking.actualCheckinDate = new Date();
                }
                if (newStatus == BookingStatusEnum.CHECKED_OUT) {
                    if (payment.paymentStatusId != PaymentStatusEnum.Paid) 
                        throw new Error("Thanh toán tiền rồi mới được check-out.")
                    booking.actualCheckoutDate = new Date();
                }
                booking.bookingStatusId = data.bookingStatusId;
            }
            return this.bookingRepo.save(booking);
        })
    }

    // GET
    async get(id: number): Promise<Booking> {
        const booking = await this.bookingRepo.findOneBy({ id });
        if (!booking) throw new Error("Booking not found");
        return booking;
    }

    async getAll(): Promise<Booking[]> {
        return this.bookingRepo.find({ order: { id: "ASC" } });
    }

    async getByUser(userId: number): Promise<Booking[]> {
        return this.bookingRepo.find({
            where: { userId, guestId: IsNull() },
        });
    }

    async cancelBooking(bookingId: number, userId: number): Promise<Booking> {
        const booking = await this.bookingRepo.findOneBy({ id: bookingId, userId });
        if (!booking) {
            throw new Error("Booking not found or not yours");
        }
        if (booking.bookingStatusId == BookingStatusEnum.CANCELLED) {
            throw new Error("Booking already cancelled");
        }

        if (booking.bookingStatusId === BookingStatusEnum.CHECKED_OUT) {
            throw new Error("Booking already checkout");
        }

        if (booking.bookingStatusId === BookingStatusEnum.NO_SHOW) {
            throw new Error("Booking already marked NOSHOW");
        }

        booking.bookingStatusId = BookingStatusEnum.CANCELLED;
        const cancelledBooking = await this.bookingRepo.save(booking);

        const payment = await this.paymentRepo.findOneBy({ bookingId: cancelledBooking.id })
        if (!payment) throw new Error("Payment doesn't exist.");
        if (payment.paidAmount)
            payment.paymentStatusId = PaymentStatusEnum.ConsiderRefund;
        else
            payment.paymentStatusId = PaymentStatusEnum.Unpaid;
    
        await this.paymentRepo.save(payment);

        return cancelledBooking;
    }
    
    async authorizerCancelBooking(bookingId: number): Promise<Booking> {
        const booking = await this.bookingRepo.findOneBy({ id: bookingId });
        if (!booking) {
            throw new Error("Booking not found or not yours");
        }

        if (booking.bookingStatusId == BookingStatusEnum.CANCELLED) {
            throw new Error("Booking already cancelled");
        }

        if (booking.bookingStatusId === BookingStatusEnum.CHECKED_OUT) {
            throw new Error("Booking already checkout");
        }

        if (booking.bookingStatusId === BookingStatusEnum.NO_SHOW) {
            throw new Error("Booking already marked NOSHOW");
        }

        booking.bookingStatusId = BookingStatusEnum.CANCELLED;
        const cancelledBooking = await this.bookingRepo.save(booking);

        const payment = await this.paymentRepo.findOneBy({ bookingId: cancelledBooking.id })
        if (!payment) throw new Error("Payment doesn't exist.");
        if (payment.paidAmount)
            payment.paymentStatusId = PaymentStatusEnum.ConsiderRefund;
        else
            payment.paymentStatusId = PaymentStatusEnum.Unpaid;
    
        await this.paymentRepo.save(payment);

        return cancelledBooking;
    }
}
