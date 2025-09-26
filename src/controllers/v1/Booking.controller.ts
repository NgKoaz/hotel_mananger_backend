import { Request, Response } from "express";
import { Routes, Post, Get, Put, Delete, UseMiddleware } from "../../decorators/routes.decorator";
import { SingletonService } from "../../decorators/service.decorator";
import { BookingService } from "../../services/Booking.service";
import { JwtPayloadMiddleware } from "../../middlewares/jwtPayload.middleware";
import { validateBookingDates } from "../../utils/validator";
import { UserService } from "../../services/User.service";
import { RoleService } from "../../services/Role.service";
import { UserRoleService } from "../../services/UserRole.service";
import { BookingItemService } from "../../services/BookingItem.service";
import { AddonService } from "../../services/Addon.service";
import { RoomService } from "../../services/Room.service";
import { PaymentService } from "../../services/Payment.service";
import { PaymentDiscountService } from "../../services/PaymentDiscount.service";
import { PaymentTransactionService } from "../../services/PaymentTransaction.service";
import { DiscountService } from "../../services/Discount.service";
import { RoomTypeService } from "../../services/RoomType.service";

@SingletonService()
@Routes("/bookings")
export class BookingController {

    constructor(
        private bookingService: BookingService,
        private bookingItemService: BookingItemService,
        private addonService: AddonService,
        private roomService: RoomService,
        private paymentService: PaymentService,
        private paymentDiscountService: PaymentDiscountService,
        private paymentTransactionService: PaymentTransactionService,
        private discountService: DiscountService,
        private roomTypeService: RoomTypeService
    ) {}

    /**
     * Create Booking
     */
    @Post("/")
    @UseMiddleware(JwtPayloadMiddleware)
    async create(req: Request, res: Response) {
        try {
            const {
                firstName,
                lastName,
                email,
                phone,
                checkinDate,
                checkoutDate,
                numChildren,
                numAdults,
                roomIds,
                addons,
                discounts,
            } = req.body;
        
            if (
                !req.jwtPayload?.userId ||
                !checkinDate ||
                !checkoutDate ||
                (numAdults ?? 0) == 0 || 
                !roomIds?.length
            ) {
                return res.status(400).json({ message: "Thiếu field bắt buộc" });
            }
        
            validateBookingDates(checkinDate, checkoutDate);

            const booking = await this.bookingService.create({
                firstName,
                lastName,
                email,
                phone,
            }, 
            {
                userId: req.jwtPayload.userId,
                checkinDate,
                checkoutDate,
                numChildren,
                numAdults,
                roomIds,
                addons: addons || [],
                discounts: discounts || []
            });

            return res.status(201).json(booking);
        } catch (err: any) {
            return res.status(500).json({ message: err.message || "Create failed", status: 1 });
        }
    }

    /**
     * Get all bookings
     */
    @Get("/")
    async list(req: Request, res: Response) {
        try {
            const { type } = req.query;
            if (!type) {
                const bookings = await this.bookingService.getAll();
                return res.status(200).json(bookings);
            } else {
                const bookings = await this.bookingService.getAll();
                const bookingIds = bookings.map(b => b.id);
                const bookingItems = await this.bookingItemService.getItemsByBookingIds(bookingIds);
                const addons = await this.addonService.getAllAddons();
                const rooms = await this.roomService.getAllRooms();
                const payments = await this.paymentService.getAllByBookingIds(bookingIds);
                const paymentIds = payments.map(p => p.id);
                const paymentDiscounts = await this.paymentDiscountService.getAll(paymentIds);
                const paymentTransactions = await this.paymentTransactionService.getAllByPaymentIds(paymentIds);
                const discounts = await this.discountService.getAll();
                const roomTypes = await this.roomTypeService.getAllRoomTypes(); 
                return res.status(200).json({ bookings, bookingItems, addons, rooms, payments, paymentDiscounts, paymentTransactions, discounts, roomTypes});
            }
        } catch (err: any) {
            return res.status(500).json({ error: err.message || "Fetch failed" });
        }
    }

    /**
     * Get booking by id
     */
    @Get("/:id")
    async getById(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const booking = await this.bookingService.get(Number(id));
            if (!booking) return res.status(404).json({ error: "Booking not found" });
            return res.status(200).json(booking);
        } catch (err: any) { 
            return res.status(500).json({ error: err.message || "Fetch failed" });
        }
    }

    /**
     * Update booking
     */
    @Put("/:id")
    async updateBookingStatus(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const {
                bookingStatusId
            } = req.body;

            if (!id || !bookingStatusId) {
                return res.status(400).json({ message: "Some fields are missing."})
            } 

            const updated = await this.bookingService.update(Number(id), {
                bookingStatusId
            });
            return res.status(200).json(updated);
        } catch (err: any) {
            return res.status(500).json({ message: err.message || "Update failed" });
        }
    }

    /**
     * Delete booking
     */
    @Delete("/:id")
    @UseMiddleware(JwtPayloadMiddleware)
    async cancel(req: Request, res: Response) {
        try {
            const { id: bookingId } = req.params;
            const userId = req.jwtPayload?.userId;
            await this.bookingService.cancelBooking(Number(bookingId), Number(userId));
            return res.status(200).json({ message: `Booking ${bookingId} cancelled`, status: 0 });
        } catch (err: any) {    
            return res.status(500).json({ message: err.message || "Delete failed", status: 1 });
        }
    }
}
