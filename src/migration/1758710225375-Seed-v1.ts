import { MigrationInterface, QueryRunner } from "typeorm";

export class V1Seed1758710225375 implements MigrationInterface {
    name = 'V1Seed1758710225375'

    public async up(queryRunner: QueryRunner): Promise<void> {
        // ROOM STATUS
        await queryRunner.query(`
            INSERT INTO room_status (name, description) VALUES
            ('Available', 'Phòng trống, có thể đặt ngay'),
            ('Occupied', 'Phòng đang có khách'),
            ('Reserved', 'Phòng đã được đặt nhưng chưa check-in'),
            ('Maintenance', 'Phòng không sử dụng được do bảo trì hoặc sửa chữa'),
            ('Cleaning', 'Phòng vừa trả khách, cần dọn dẹp'),
            ('Hold', 'Phòng tạm giữ cho mục đích đặc biệt');
        `);

        // ROLE
        await queryRunner.query(`
            INSERT INTO role (name) VALUES
            ('Admin'),
            ('Receptionist'),
            ('Customer');
        `);

        // BOOKING STATUS
        await queryRunner.query(`
            INSERT INTO booking_status (name, description) VALUES
            ('Pending', 'Đặt phòng đang chờ xử lý'),
            ('Confirmed', 'Đặt phòng đã được xác nhận'),
            ('Checked-in', 'Khách đã nhận phòng'),
            ('Checked-out', 'Khách đã trả phòng'),
            ('Cancelled', 'Đặt phòng đã bị hủy'),
            ('No-show', 'Khách không đến nhận phòng');
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<any> {
        // ROOM STATUS
        await queryRunner.query(`
            DELETE FROM room_status
            WHERE name IN ('Available', 'Occupied', 'Reserved', 'Maintenance', 'Cleaning', 'Hold');
        `);

        // ROLE
        await queryRunner.query(`
            DELETE FROM role
            WHERE name IN ('Admin','Receptionist','Customer');
        `);

        // BOOKING STATUS
        await queryRunner.query(`
            DELETE FROM booking_status 
            WHERE name IN ('Pending','Confirmed','Checked-in','Checked-out','Cancelled','No-show');
        `);
    }

}
