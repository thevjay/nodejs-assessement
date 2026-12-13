import { Request, Response, NextFunction } from "express";

import jwt from "jsonwebtoken";

import { env } from "../config/env";

interface JwtPayload {
    userId: number;
}

export const authenticate = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {

        // Get authorization header
        const authHeader = req.headers.authorization;

        if(!authHeader?.startsWith("Bearer ")) {
            res.status(401).json({
                success: false,
                message: "Access token required"
            });
            return;
        }

        // Extract token
        const token = authHeader?.split(" ")[1];

        // Verify token
        const decoded = jwt.verify(String(token),env.JWT_SECRET) as JwtPayload;

        console.log(decoded)
        // Store user ID for downstream handlers
        req.userId = decoded.userId;

        next()

    }catch(err){

        res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        })
    }
}