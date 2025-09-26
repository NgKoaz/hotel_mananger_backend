import "reflect-metadata";
import app from "./app";
import { AppDataSource } from "./data-source";

const PORT: number = Number(process.env.PORT) || 3000;

AppDataSource.initialize()
    .then(() => {
        console.log("Database connected");
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Database connection failed:", error);
    });
