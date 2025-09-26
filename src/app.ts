import express, { Application, Request, Response } from "express";
import bodyParser from "body-parser";
import cors from "cors";
import cookieParser from 'cookie-parser';
import apiRoutes from "./controllers/routes";
import path from "path";


const app: Application = express();

// Middleware
app.use(cors({
    origin: "http://localhost:5173", 
    credentials: true              
}));
app.use(bodyParser.json());
app.use(cookieParser());

app.use("/uploads", express.static(path.join(__dirname, "../public/uploads")));

// Routes
app.use("/api", apiRoutes);


// Test
app.get("/test", (_req: Request, res: Response) => {
    res.status(200).json({ status: "ok" });
});

app.get("/testfdsfds", (_req: Request, res: Response) => {
    res.status(200).json({ status: "ok" });
});



export default app;
