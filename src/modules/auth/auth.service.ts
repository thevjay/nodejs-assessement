import { AppError } from "../../utils/AppError";
import { generateToken } from "../../utils/jwt";
import { getUserByNameRepo ,createUserRepo} from "../users/user.repository"

import bcrypt from "bcryptjs"

export const registerSvc = async (name: string, password: string) => {

    // Check existing user
    const existingUser = await getUserByNameRepo(name);

    if (existingUser) {
        throw new AppError(409, "User already exists");
    } 

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save user
    const user = await createUserRepo(name,hashedPassword)

    // return
    return user;
}

export const loginSvc = async (name: string, password: string) => {

    // Find user
    const user = await getUserByNameRepo(name);

    if (!user) {
        throw new AppError(401, "Invalid credentials");
    }

    // Compare password
    const isPasswordValid = await bcrypt.compare(
        password,
        user.password
    );

    if(!isPasswordValid) {
        throw new AppError(401, "Invalid credentials");
    }

    // Generate JWT
    const token =  generateToken(user.id)

    return {
        user: {
            id: user.id,
            name: user.name
        },
        token
    }
}