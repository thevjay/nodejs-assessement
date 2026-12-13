import { Request, Response, NextFunction } from "express";

import { loginSvc,registerSvc} from "./auth.service"

export const registerHandler = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {

        const { name, password } = req.body;

        const user = await registerSvc(name,password);

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: user
        });
    }catch(err){
        next(err)
    }
}

// Login controller
export const login = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {

        const { name, password } = req.body;

        const result = await loginSvc(name, password);

        res.status(200).json({
            success: true,
            message: "Login successful",
            data: result
        })

    } catch(err){
        next(err)
    }
}