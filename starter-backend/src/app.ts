import express,{ Application, Request, Response } from "express";
import cors from 'cors';
import cookieParser from "cookie-parser";
import notFound from "./app/middlewares/notFound";
import globalErrorHandler from "./app/middlewares/globalErrorHandler";
import router from "./app/routes";


const app:Application = express();
// // Middlewares
// // 🔐 CORS Configuration
app.use(cors({
    origin: ['http://localhost:5000', 'http://localhost:5173'],
    credentials: true
}));

// // 🍪 Cookie Parser (important for auth later)
app.use(cookieParser());

// //📦 Body Parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// // Health Check
app.get("/", (req:Request, res:Response) => {
  res.json({
    success: true,
    message: "Travinity API is running 🚀",
    uptime: process.uptime().toFixed(2) + "s",
    timestamp: new Date().toISOString()
  });
});

// // Routes
app.use("/api/v1", router);

// // ❌ Not Found Route (must be before error handler)
 app.use(notFound);

// // Global Error Handler
app.use(globalErrorHandler);

// // ⚠️ Global Error Handler (always last)
// // app.use(globalErrorHandler);



export default app;
