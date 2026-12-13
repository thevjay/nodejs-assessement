import express from "express";

import userRouter from "./modules/users/user.routes"
import { errorHandler } from "./middleware/error.middleware";

import authRoutes from "./modules/auth/auth.routes"

import emailRoutes from "./modules/notification/email.routes";

const app = express();


// Middleware 
app.use(express.json());


// Health API
app.get("/health", (req,res) => {
    res.status(200).json({
        success: true,
        message: "Employee API is running"
    })
})

app.use("/api/notifications", emailRoutes);
app.use("/api/auth",authRoutes)
app.use("/api/users",userRouter);


// Unknow routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
})


// Global error handler - must be last
app.use(errorHandler)

export default app;