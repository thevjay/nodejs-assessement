import bcrypt from "bcryptjs"

import { createUserRepo,getAllUsersRepo,getUserByIdRepo,updateUserRepo,deleteUserRepo } from "./user.repository"
import { AppError } from "../../utils/AppError" 

// Create user
export const createUserSvc = async (name: string,password: string) => {
    
    const hashedPassword = await bcrypt.hash(password,10)

    const result = await createUserRepo(name,hashedPassword) 
    return result
}


// Get all users
export const getAllUsersSvc = async () => {
    return await getAllUsersRepo();
}

// Get user by ID
export const getUserByIdSvc = async (id: number) => {

    const user = await getUserByIdRepo(id);

    if(!user) {
        throw new AppError(404,"User not found")
    }

    return user;

}


// Update user
export const updateUserSvc = async (id: number, name: string) => {
    const user = await updateUserRepo(id,name)

    if(!user) {
        throw new AppError(404,"User not found");
    }

    return user;
}

// Delete user
export const deleteUserSvc = async (id: number) => {
    const deleted = await deleteUserRepo(id)

    if(!deleted) {
        throw new AppError(404,"User not found")
    }

    return true;
}