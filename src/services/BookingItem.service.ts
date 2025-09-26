import { AppDataSource } from "../data-source";
import { BookingItem } from "../entities/BookingItem";
import { SingletonService } from "../decorators/service.decorator";
import { BookingItemTypeEnum } from "../enums/BookingItemType.enum";
import { In } from "typeorm";

@SingletonService()
export class BookingItemService {
    private repo = AppDataSource.getRepository(BookingItem);

    // CREATE
    async createItem(data: Partial<BookingItem>): Promise<BookingItem> {
        if (!data.bookingId) throw new Error("bookingId is required");
        if (!data.unitPrice && data.unitPrice !== 0) throw new Error("unitPrice is required");
        if (!data.quantity && data.quantity !== 0) throw new Error("quantity is required");
        if (!data.itemTypeId) throw new Error("itemTypeId is required");
        if (!data.itemId) throw new Error("itemId is required");

        const item = this.repo.create(data);
        return this.repo.save(item);
    }

    // GET ALL ITEMS BY BOOKING
    async getItemsByBookingIds(bookingIds: number[]): Promise<BookingItem[]> {
        return this.repo.find({ where: { bookingId: In(bookingIds) } });
    }

    // GET ALL ITEMS BY BOOKING
    async getItemsByBookingId(bookingId: number): Promise<BookingItem[]> {
        const item = await this.repo.find({ where: { bookingId: bookingId } });
        return item;
    }

    // GET SINGLE ITEM
    async getItem(bookingId: number, roomId: number): Promise<BookingItem> {
        const item = await this.repo.findOne({ where: { bookingId, roomId } });
        if (!item) throw new Error("BookingItem not found");
        return item;
    }

    // UPDATE
    async updateItem(bookingId: number, roomId: number, data: Partial<BookingItem>): Promise<BookingItem> {
        const existing = await this.getItem(bookingId, roomId);
        this.repo.merge(existing, data);
        return this.repo.save(existing);
    }

    // DELETE
    async removeItem(bookingId: number, roomId: number): Promise<void> {
        const existing = await this.getItem(bookingId, roomId);
        await this.repo.delete({ bookingId: existing.bookingId, roomId: existing.roomId });
    }

    // GET ALL ITEMS BY TYPE
    async getItemsByType(bookingId: number, type: BookingItemTypeEnum): Promise<BookingItem[]> {
        return this.repo.find({ where: { bookingId, itemTypeId: type } });
    }

    // BATCH DELETE
    async removeItems(bookingId: number, roomIds: number[]): Promise<void> {
        if (!roomIds.length) return;
        await this.repo.delete({ bookingId, roomId: In(roomIds) });
    }
}
