import { z } from 'zod'

export const registerSchema = z.object({
    name: z.string().min(3),
    password: z.string().min(3)
});

export const loginSchema = z.object({
    name: z.string().min(3),
    password: z.string().min(3)
})