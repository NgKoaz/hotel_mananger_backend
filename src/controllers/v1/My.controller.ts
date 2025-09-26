import { Request, Response } from "express";
import { Routes, Get, UseMiddleware, Delete, Post } from "../../decorators/routes.decorator";
import { SingletonService } from "../../decorators/service.decorator";
import { BookingService } from "../../services/Booking.service";
import { JwtPayloadMiddleware } from "../../middlewares/jwtPayload.middleware";
import { UserService } from "../../services/User.service";
import { UserRoleService } from "../../services/UserRole.service";
import { AddonService } from "../../services/Addon.service";
import { RoomService } from "../../services/Room.service";
import { RoleService } from "../../services/Role.service";
import { BookingItemService } from "../../services/BookingItem.service";
import { PaymentService } from "../../services/Payment.service";
import { RoomTypeService } from "../../services/RoomType.service";
import { DiscountService } from "../../services/Discount.service";
import { PaymentDiscountService } from "../../services/PaymentDiscount.service";
import { PaymentTransactionService } from "../../services/PaymentTransaction.service";
import { validateBookingDates } from "../../utils/validator";

@SingletonService()
@Routes("/my")
export class MyController {
    private userService: UserService;
    private roleService: RoleService;
    private userRoleService: UserRoleService;
    private bookingService: BookingService;
    private bookingItemService: BookingItemService;
    private addonService: AddonService;
    private roomService: RoomService;
    private paymentService: PaymentService;
    private paymentDiscountService: PaymentDiscountService;
    private paymentTransactionService: PaymentTransactionService;
    private discountService: DiscountService;
    private roomTypeService: RoomTypeService;

    constructor(
        userService: UserService,
        roleService: RoleService,
        userRoleService: UserRoleService,
        bookingService: BookingService,
        bookingItemService: BookingItemService,
        addonService: AddonService,
        roomService: RoomService,
        paymentService: PaymentService,
        paymentDiscountService: PaymentDiscountService,
        paymentTransactionService: PaymentTransactionService,
        discountService: DiscountService,
        roomTypeService: RoomTypeService

    ) {
        this.userService = userService;
        this.roleService = roleService,
        this.userRoleService = userRoleService;
        this.bookingService = bookingService;
        this.bookingItemService = bookingItemService;
        this.addonService = addonService;
        this.roomService = roomService;
        this.paymentService = paymentService;
        this.paymentDiscountService = paymentDiscountService
        this.paymentTransactionService = paymentTransactionService
        this.discountService = discountService
        this.roomTypeService = roomTypeService;
    }

    /**
     * Get all bookings of the current user
     */
    @Get("/bookings")
    @UseMiddleware(JwtPayloadMiddleware)
    async myBookings(req: Request, res: Response) {
        try {
            const userId = req.jwtPayload!.userId;
            const bookings = await this.bookingService.getByUser(Number(userId));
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
        } catch (err: any) {
            return res.status(500).json({ message: err.message || "Fetch failed" });
        }
    }

    @Post("/bookings")
    @UseMiddleware(JwtPayloadMiddleware)
    async create(req: Request, res: Response) {
        try {
            const {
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
        
            const booking = await this.bookingService.create(null, {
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

    @Get("/profile")
    @UseMiddleware(JwtPayloadMiddleware)
    async getProfile(req: Request, res: Response) {
        try {
            const userId = req.jwtPayload?.userId;
            if (!userId) {
                return res.status(401).json({ error: "Unauthorized" });
            }

            // Lấy thông tin user từ database
            const user = await this.userService.getUser(userId);
            if (!user) {
                return res.status(404).json({ error: "User not found" });
            }

            const userRoles = await this.userRoleService.getRolesByUser(user.id);
            const { password: _, ...userData } = user;

            return res.status(200).json({ user: { ...userData} , roles: userRoles.map(ur => ur.roleId) });
        } catch (err: any) {
            console.error("Get profile error:", err);
            return res.status(500).json({ error: err.message || "Internal server error" });
        }
    }

    @Delete("/bookings/:id")
    @UseMiddleware(JwtPayloadMiddleware)
    async cancel(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const userId = req.jwtPayload?.userId;
            await this.bookingService.cancelBooking(Number(id), Number(userId));
            return res.status(200).json({ message: `Booking ${id} cancelled`, status: 0 });
        } catch (err: any) {    
            return res.status(500).json({ message: err.message || "Delete failed", status: 1 });
        }
    }
}
