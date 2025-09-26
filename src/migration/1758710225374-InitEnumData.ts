import { MigrationInterface, QueryRunner } from "typeorm";

export class InitEnumData1758710225374 implements MigrationInterface {
    name = 'InitEnumData1758710225374'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`view_type\` (\`id\` int NOT NULL AUTO_INCREMENT, \`name\` varchar(32) NOT NULL, \`description\` varchar(256) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`room_type_image\` (\`id\` int NOT NULL AUTO_INCREMENT, \`room_type_id\` int NOT NULL, \`image_url\` varchar(512) NOT NULL, \`is_primary\` bigint NOT NULL DEFAULT '0', \`sort_order\` bigint NOT NULL DEFAULT '0', \`uploaded_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`user_role\` (\`user_id\` int NOT NULL, \`role_id\` int NOT NULL, PRIMARY KEY (\`user_id\`, \`role_id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`user\` (\`id\` int NOT NULL AUTO_INCREMENT, \`first_name\` varchar(64) NOT NULL, \`last_name\` varchar(64) NOT NULL, \`username\` varchar(64) NOT NULL, \`password\` varchar(64) NOT NULL, \`email\` varchar(64) NOT NULL, \`phone\` varchar(16) NOT NULL, \`is_active\` tinyint NOT NULL DEFAULT 1, \`lastLogin\` bigint NOT NULL DEFAULT '0', \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, UNIQUE INDEX \`IDX_e12875dfb3b1d92d7d7c5377e2\` (\`email\`), UNIQUE INDEX \`IDX_8e1f623798118e629b46a9e629\` (\`phone\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`room_type\` (\`id\` int NOT NULL AUTO_INCREMENT, \`name\` varchar(256) NOT NULL, \`base_price\` int NOT NULL, \`max_adults\` int NOT NULL DEFAULT '0', \`max_children\` int NOT NULL DEFAULT '0', \`area\` int NOT NULL DEFAULT '0', \`view_type_id\` int NOT NULL, \`description\` varchar(256) NULL, \`is_deleted\` tinyint NOT NULL DEFAULT 0, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`room_type_amenity\` (\`room_type_id\` int NOT NULL, \`amenity_id\` int NOT NULL, \`quantity\` int NOT NULL DEFAULT '1', PRIMARY KEY (\`room_type_id\`, \`amenity_id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`room_type_bed_type\` (\`room_type_id\` int NOT NULL, \`bet_type_id\` int NOT NULL, \`quantity\` int NOT NULL DEFAULT '1', PRIMARY KEY (\`room_type_id\`, \`bet_type_id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`room_status\` (\`id\` int NOT NULL AUTO_INCREMENT, \`name\` varchar(255) NOT NULL, \`description\` varchar(256) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`room\` (\`id\` int NOT NULL AUTO_INCREMENT, \`room_number\` int NOT NULL, \`floor_id\` int NOT NULL, \`room_type_id\` int NOT NULL, \`room_status_id\` int NOT NULL, \`is_deleted\` tinyint NOT NULL DEFAULT 0, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`role\` (\`id\` int NOT NULL AUTO_INCREMENT, \`name\` varchar(64) NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`payment_transaction\` (\`id\` int NOT NULL AUTO_INCREMENT, \`payment_id\` int NOT NULL, \`gateway_transaction_id\` int NOT NULL, \`amount\` int NOT NULL, \`description\` varchar(256) NULL, \`created_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`payment_status\` (\`id\` int NOT NULL AUTO_INCREMENT, \`name\` varchar(32) NOT NULL, \`description\` varchar(256) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`payment_discount\` (\`payment_id\` int NOT NULL, \`discount_id\` int NOT NULL, PRIMARY KEY (\`payment_id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`payment\` (\`id\` int NOT NULL AUTO_INCREMENT, \`booking_id\` int NOT NULL, \`total_amount\` int NOT NULL, \`paid_amount\` int NOT NULL, \`paid_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`guest\` (\`id\` int NOT NULL AUTO_INCREMENT, \`first_name\` varchar(32) NOT NULL, \`last_name\` varchar(32) NOT NULL, \`email\` varchar(64) NOT NULL, \`phone\` varchar(16) NOT NULL, \`created_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`fine_fee\` (\`id\` int NOT NULL AUTO_INCREMENT, \`name\` varchar(128) NOT NULL, \`base_price\` int NOT NULL DEFAULT '0', \`description\` varchar(256) NULL, \`is_deleted\` tinyint NOT NULL DEFAULT 0, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`floor\` (\`id\` int NOT NULL AUTO_INCREMENT, \`name\` varchar(255) NOT NULL, \`description\` varchar(255) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`discount\` (\`id\` int NOT NULL AUTO_INCREMENT, \`code\` varchar(32) NULL, \`description\` varchar(256) NULL, \`percent\` int NOT NULL, \`max_amount\` int NULL, \`valid_from\` timestamp NOT NULL, \`valid_to\` timestamp NOT NULL, \`used_count\` int NOT NULL DEFAULT '0', \`usage_limit\` int NOT NULL DEFAULT '0', \`min_order_amount\` int NOT NULL DEFAULT '0', \`is_active\` tinyint NOT NULL DEFAULT 1, \`created_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP, UNIQUE INDEX \`IDX_087926f6fec32903be3c8eedfa\` (\`code\`), UNIQUE INDEX \`IDX_4857f6ccab1ff58e9164bec102\` (\`description\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`booking_status\` (\`booking_id\` int NOT NULL AUTO_INCREMENT, \`name\` varchar(32) NOT NULL, \`description\` varchar(256) NOT NULL, PRIMARY KEY (\`booking_id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`booking_item_type\` (\`id\` int NOT NULL AUTO_INCREMENT, \`name\` varchar(32) NOT NULL, \`description\` varchar(256) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`booking_item\` (\`booking_id\` int NOT NULL, \`room_id\` int NOT NULL, \`unit_price\` int NOT NULL, \`quantity\` int NOT NULL, \`item_type_id\` int NOT NULL, \`item_id\` int NOT NULL, PRIMARY KEY (\`booking_id\`, \`room_id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`booking\` (\`id\` int NOT NULL AUTO_INCREMENT, \`user_id\` int NOT NULL, \`guest_id\` int NOT NULL, \`checkin_date\` timestamp NOT NULL, \`checkout_date\` timestamp NOT NULL, \`num_children\` int NOT NULL DEFAULT '0', \`num_adults\` int NOT NULL DEFAULT '1', \`booking_status_id\` int NOT NULL, \`description\` varchar(256) NULL, \`updated_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP(6), \`created_at\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP, \`payment_status_id\` int NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`bed_type\` (\`id\` int NOT NULL AUTO_INCREMENT, \`name\` varchar(64) NOT NULL, \`description\` varchar(256) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`amenity\` (\`id\` int NOT NULL AUTO_INCREMENT, \`name\` varchar(128) NOT NULL, \`description\` varchar(256) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`addon\` (\`id\` int NOT NULL AUTO_INCREMENT, \`name\` varchar(128) NOT NULL, \`base_price\` int NOT NULL DEFAULT '0', \`description\` varchar(256) NULL, \`is_active\` tinyint NOT NULL DEFAULT 0, \`is_deleted\` tinyint NOT NULL DEFAULT 0, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`booking\` ADD CONSTRAINT \`FK_276896d1a1a30be6de9d7d43f53\` FOREIGN KEY (\`user_id\`) REFERENCES \`user\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`booking\` ADD CONSTRAINT \`FK_79997168f153dbefd556e86c405\` FOREIGN KEY (\`payment_status_id\`) REFERENCES \`payment_status\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`booking\` ADD CONSTRAINT \`FK_445aef254e63d069e6afa2d6206\` FOREIGN KEY (\`booking_status_id\`) REFERENCES \`booking_status\`(\`booking_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`booking\` DROP FOREIGN KEY \`FK_445aef254e63d069e6afa2d6206\``);
        await queryRunner.query(`ALTER TABLE \`booking\` DROP FOREIGN KEY \`FK_79997168f153dbefd556e86c405\``);
        await queryRunner.query(`ALTER TABLE \`booking\` DROP FOREIGN KEY \`FK_276896d1a1a30be6de9d7d43f53\``);
        await queryRunner.query(`DROP TABLE \`addon\``);
        await queryRunner.query(`DROP TABLE \`amenity\``);
        await queryRunner.query(`DROP TABLE \`bed_type\``);
        await queryRunner.query(`DROP TABLE \`booking\``);
        await queryRunner.query(`DROP TABLE \`booking_item\``);
        await queryRunner.query(`DROP TABLE \`booking_item_type\``);
        await queryRunner.query(`DROP TABLE \`booking_status\``);
        await queryRunner.query(`DROP INDEX \`IDX_4857f6ccab1ff58e9164bec102\` ON \`discount\``);
        await queryRunner.query(`DROP INDEX \`IDX_087926f6fec32903be3c8eedfa\` ON \`discount\``);
        await queryRunner.query(`DROP TABLE \`discount\``);
        await queryRunner.query(`DROP TABLE \`floor\``);
        await queryRunner.query(`DROP TABLE \`fine_fee\``);
        await queryRunner.query(`DROP TABLE \`guest\``);
        await queryRunner.query(`DROP TABLE \`payment\``);
        await queryRunner.query(`DROP TABLE \`payment_discount\``);
        await queryRunner.query(`DROP TABLE \`payment_status\``);
        await queryRunner.query(`DROP TABLE \`payment_transaction\``);
        await queryRunner.query(`DROP TABLE \`role\``);
        await queryRunner.query(`DROP TABLE \`room\``);
        await queryRunner.query(`DROP TABLE \`room_status\``);
        await queryRunner.query(`DROP TABLE \`room_type_bed_type\``);
        await queryRunner.query(`DROP TABLE \`room_type_amenity\``);
        await queryRunner.query(`DROP TABLE \`room_type\``);
        await queryRunner.query(`DROP INDEX \`IDX_8e1f623798118e629b46a9e629\` ON \`user\``);
        await queryRunner.query(`DROP INDEX \`IDX_e12875dfb3b1d92d7d7c5377e2\` ON \`user\``);
        await queryRunner.query(`DROP TABLE \`user\``);
        await queryRunner.query(`DROP TABLE \`user_role\``);
        await queryRunner.query(`DROP TABLE \`room_type_image\``);
        await queryRunner.query(`DROP TABLE \`view_type\``);
    }

}
