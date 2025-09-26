export function validateBookingDates(checkinDate: string | Date, checkoutDate: string | Date): void {
    const checkin: Date = new Date(checkinDate);
    const checkout: Date = new Date(checkoutDate);
    const now: Date = new Date();

    if (checkin < now) {
        throw new Error("Check-in phải sau thời điểm hiện tại");
    }

    const checkinDay: number = new Date(checkin.getFullYear(), checkin.getMonth(), checkin.getDate()).getTime();
    const checkoutDay: number = new Date(checkout.getFullYear(), checkout.getMonth(), checkout.getDate()).getTime();
    
    if (checkoutDay <= checkinDay) {
        throw new Error("Phải checkout sau ít nhất 1 đêm");
    }

    const forbiddenCheckinHour: number = 23;
    const forbiddenCheckoutHour: number = 6;

    if (checkin.getHours() >= forbiddenCheckinHour) {
        throw new Error(`Không cho phép check-in sau ${forbiddenCheckinHour}h`);
    }

    if (checkout.getHours() <= forbiddenCheckoutHour) {
        throw new Error(`Không cho phép check-out trước ${forbiddenCheckoutHour}h`);
    }
}