import { z } from "zod";

export const registerSchema = z.object({
    username: z.string().min(3, "Username must be longer than 3 character"),
    email: z.string().email("Invalid email format"),
    password: z.string().min(6, "Password must be 6 character long")
})

export const loginSchema =  z.object({
    username: z.string().min(1, "Username is required"),
    password: z.string().min(6, "Password is required")
})

export type IUserDataRegister = z.infer<typeof registerSchema>;
export type IUserDataLogin = z.infer<typeof loginSchema>;