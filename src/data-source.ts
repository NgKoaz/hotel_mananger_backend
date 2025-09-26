// src/data-source.ts
import "reflect-metadata";
import { DataSource } from "typeorm";
import * as dotenv from "dotenv";

dotenv.config()


export const AppDataSource: DataSource = new DataSource({
    type: "mysql",
    host: process.env.DB_HOST!,
    port: Number(process.env.DB_PORT!),
    username: process.env.DB_USER!,
    password: process.env.DB_PASS!,
    database: process.env.DB_NAME!,
    synchronize: false,
    extra: {
        "charset": "utf8mb4_unicode_ci"
    },
    logging: false,
    entities: [
        "./src/entities/**/*.ts"
    ],
    migrations: [
        "./src/migration/**/*.ts"
    ],
    subscribers: [
        "./src/subscriber/**/*.ts"
    ],
});
