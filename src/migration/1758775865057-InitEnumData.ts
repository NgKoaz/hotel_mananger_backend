import { MigrationInterface, QueryRunner } from "typeorm";

export class InitEnumData1758775865057 implements MigrationInterface {
    name = 'InitEnumData1758775865057'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`payment\` DROP COLUMN \`total_amount\``);
        await queryRunner.query(`ALTER TABLE \`payment\` DROP COLUMN \`paid_at\``);
        await queryRunner.query(`ALTER TABLE \`booking_item\` DROP PRIMARY KEY`);
        await queryRunner.query(`ALTER TABLE \`booking_item\` ADD PRIMARY KEY (\`booking_id\`)`);
        await queryRunner.query(`ALTER TABLE \`booking_item\` DROP COLUMN \`room_id\``);
        await queryRunner.query(`ALTER TABLE \`payment\` ADD \`booking_amount\` int NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`payment\` ADD \`adding_fee_amount\` int NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`payment\` ADD \`refunded_amount\` int NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`payment\` ADD \`payment_status_id\` int NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`payment\` ADD \`updated_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE \`payment\` ADD \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE \`booking\` ADD \`actual_checkin_date\` timestamp NULL`);
        await queryRunner.query(`ALTER TABLE \`user\` CHANGE \`created_at\` \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE \`room_type_image\` CHANGE \`uploaded_at\` \`uploaded_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE \`room_type\` CHANGE \`description\` \`description\` varchar(256) NULL`);
        await queryRunner.query(`ALTER TABLE \`room_status\` CHANGE \`description\` \`description\` varchar(256) NULL`);
        await queryRunner.query(`ALTER TABLE \`payment_transaction\` CHANGE \`description\` \`description\` varchar(256) NULL`);
        await queryRunner.query(`ALTER TABLE \`payment_transaction\` CHANGE \`created_at\` \`created_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE \`payment_status\` CHANGE \`description\` \`description\` varchar(256) NULL`);
        await queryRunner.query(`ALTER TABLE \`guest\` CHANGE \`created_at\` \`created_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE \`discount\` CHANGE \`code\` \`code\` varchar(32) NULL`);
        await queryRunner.query(`ALTER TABLE \`discount\` CHANGE \`description\` \`description\` varchar(256) NULL`);
        await queryRunner.query(`ALTER TABLE \`discount\` CHANGE \`max_amount\` \`max_amount\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`discount\` CHANGE \`valid_from\` \`valid_from\` timestamp NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`discount\` CHANGE \`valid_to\` \`valid_to\` timestamp NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`discount\` CHANGE \`created_at\` \`created_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE \`floor\` CHANGE \`description\` \`description\` varchar(255) NULL`);
        await queryRunner.query(`ALTER TABLE \`fine_fee\` CHANGE \`description\` \`description\` varchar(256) NULL`);
        await queryRunner.query(`ALTER TABLE \`booking\` DROP FOREIGN KEY \`FK_79997168f153dbefd556e86c405\``);
        await queryRunner.query(`ALTER TABLE \`booking\` CHANGE \`guest_id\` \`guest_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`booking\` CHANGE \`checkin_date\` \`checkin_date\` timestamp NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`booking\` CHANGE \`checkout_date\` \`checkout_date\` timestamp NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`booking\` CHANGE \`checkout_date\` \`checkout_date\` timestamp NULL`);
        await queryRunner.query(`ALTER TABLE \`booking\` CHANGE \`description\` \`description\` varchar(256) NULL`);
        await queryRunner.query(`ALTER TABLE \`booking\` CHANGE \`updated_at\` \`updated_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP(6)`);
        await queryRunner.query(`ALTER TABLE \`booking\` CHANGE \`created_at\` \`created_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE \`booking\` CHANGE \`payment_status_id\` \`payment_status_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`bed_type\` CHANGE \`description\` \`description\` varchar(256) NULL`);
        await queryRunner.query(`ALTER TABLE \`addon\` CHANGE \`description\` \`description\` varchar(256) NULL`);
        await queryRunner.query(`ALTER TABLE \`amenity\` CHANGE \`description\` \`description\` varchar(256) NULL`);
        await queryRunner.query(`ALTER TABLE \`booking\` ADD CONSTRAINT \`FK_79997168f153dbefd556e86c405\` FOREIGN KEY (\`payment_status_id\`) REFERENCES \`payment_status\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`booking\` DROP FOREIGN KEY \`FK_79997168f153dbefd556e86c405\``);
        await queryRunner.query(`ALTER TABLE \`amenity\` CHANGE \`description\` \`description\` varchar(256) NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`addon\` CHANGE \`description\` \`description\` varchar(256) NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`bed_type\` CHANGE \`description\` \`description\` varchar(256) NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`booking\` CHANGE \`payment_status_id\` \`payment_status_id\` int NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`booking\` CHANGE \`created_at\` \`created_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)`);
        await queryRunner.query(`ALTER TABLE \`booking\` CHANGE \`updated_at\` \`updated_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)`);
        await queryRunner.query(`ALTER TABLE \`booking\` CHANGE \`description\` \`description\` varchar(256) NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`booking\` CHANGE \`checkout_date\` \`checkout_date\` timestamp NOT NULL DEFAULT ''0000-00-00 00:00:00''`);
        await queryRunner.query(`ALTER TABLE \`booking\` CHANGE \`checkout_date\` \`checkout_date\` timestamp NOT NULL DEFAULT ''0000-00-00 00:00:00''`);
        await queryRunner.query(`ALTER TABLE \`booking\` CHANGE \`checkin_date\` \`checkin_date\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP() ON UPDATE CURRENT_TIMESTAMP()`);
        await queryRunner.query(`ALTER TABLE \`booking\` CHANGE \`guest_id\` \`guest_id\` int NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`booking\` ADD CONSTRAINT \`FK_79997168f153dbefd556e86c405\` FOREIGN KEY (\`payment_status_id\`) REFERENCES \`payment_status\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`fine_fee\` CHANGE \`description\` \`description\` varchar(256) NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`floor\` CHANGE \`description\` \`description\` varchar(255) NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`discount\` CHANGE \`created_at\` \`created_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)`);
        await queryRunner.query(`ALTER TABLE \`discount\` CHANGE \`valid_to\` \`valid_to\` timestamp NOT NULL DEFAULT ''0000-00-00 00:00:00''`);
        await queryRunner.query(`ALTER TABLE \`discount\` CHANGE \`valid_from\` \`valid_from\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP() ON UPDATE CURRENT_TIMESTAMP()`);
        await queryRunner.query(`ALTER TABLE \`discount\` CHANGE \`max_amount\` \`max_amount\` int NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`discount\` CHANGE \`description\` \`description\` varchar(256) NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`discount\` CHANGE \`code\` \`code\` varchar(32) NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`guest\` CHANGE \`created_at\` \`created_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)`);
        await queryRunner.query(`ALTER TABLE \`payment_status\` CHANGE \`description\` \`description\` varchar(256) NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`payment_transaction\` CHANGE \`created_at\` \`created_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)`);
        await queryRunner.query(`ALTER TABLE \`payment_transaction\` CHANGE \`description\` \`description\` varchar(256) NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`room_status\` CHANGE \`description\` \`description\` varchar(256) NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`room_type\` CHANGE \`description\` \`description\` varchar(256) NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`room_type_image\` CHANGE \`uploaded_at\` \`uploaded_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP()`);
        await queryRunner.query(`ALTER TABLE \`user\` CHANGE \`created_at\` \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP()`);
        await queryRunner.query(`ALTER TABLE \`booking\` DROP COLUMN \`actual_checkin_date\``);
        await queryRunner.query(`ALTER TABLE \`payment\` DROP COLUMN \`created_at\``);
        await queryRunner.query(`ALTER TABLE \`payment\` DROP COLUMN \`updated_at\``);
        await queryRunner.query(`ALTER TABLE \`payment\` DROP COLUMN \`payment_status_id\``);
        await queryRunner.query(`ALTER TABLE \`payment\` DROP COLUMN \`refunded_amount\``);
        await queryRunner.query(`ALTER TABLE \`payment\` DROP COLUMN \`adding_fee_amount\``);
        await queryRunner.query(`ALTER TABLE \`payment\` DROP COLUMN \`booking_amount\``);
        await queryRunner.query(`ALTER TABLE \`booking_item\` ADD \`room_id\` int NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`booking_item\` DROP PRIMARY KEY`);
        await queryRunner.query(`ALTER TABLE \`booking_item\` ADD PRIMARY KEY (\`booking_id\`, \`room_id\`)`);
        await queryRunner.query(`ALTER TABLE \`payment\` ADD \`paid_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP()`);
        await queryRunner.query(`ALTER TABLE \`payment\` ADD \`total_amount\` int NOT NULL`);
    }

}
