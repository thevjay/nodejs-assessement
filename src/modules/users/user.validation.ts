import { z } from "zod"


// Create user validation
export const createUserSchema = z.object({
    name: z.string().min(3,"Name must contain at least 3 characters"),

    password: z.string().min(2,"Password must contain at least 6 characters")
});

// Update user validation
export const updateUserSchema = z.object({
    name: z.string().min(3).optional()
})