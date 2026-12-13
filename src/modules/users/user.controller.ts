import { Request, Response, NextFunction } from "express";

import { createUserSvc,deleteUserSvc,getAllUsersSvc,getUserByIdSvc,updateUserSvc } from "./user.service"


// Create user
export const createUserHandler = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { name, password } = req.body;
        
        const user = await createUserSvc(name,password);

        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: user
        })
    } catch(err){
        next(err)
    }
}

// Get all users
export const getAllUsersHandler = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const users = await getAllUsersSvc();

        res.status(200).json({
            success: true,
            data: users
        })
    }catch(err){
        next(err)
    }
}

// Get user by ID
export const getUserByIdHandler = async(
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const id = Number(req.params.id);

        const user = await getUserByIdSvc(id)

        res.status(200).json({
            success: true,
            data: user
        })

    } catch(err){
        next(err)
    }
}

// Update user
export const updateUserHandler = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const id = Number(req.params.id);

        const { name } = req.body

        const user = await updateUserSvc(id,name);

        res.status(200).json({
            success: true,
            message: "User updated successfully",
            data: user
        })

    }catch(err){
        next(err)
    }
}

// Delete user
export const deleteUserHandler = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const id = Number(req.params.id);

        await deleteUserSvc(id);

        res.status(200).json({
            success: true,
            message: "User deleted successfully"
        })
    }catch(err){
        next(err)
    }
}