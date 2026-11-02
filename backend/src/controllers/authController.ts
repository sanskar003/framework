import { Response, Request, NextFunction } from "express"
import { loginService, registerService } from "../services/authService";
import { ZodError } from "zod";
import { loginSchema, registerSchema } from "../schema/auth.schema";

export const loginController = async(
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const validateData = loginSchema.parse(req.body)
      
        const {token, user} = await loginService(validateData)
        return res.status(200).json({message: "Login successfull", token: token, user: user})
    } catch (error: any) {
        if (error instanceof ZodError) {
            return res.status(400).json({ errors: "Validation failed", details: error.flatten().fieldErrors });
        }
        console.log(error)
        return res.status(400).json({ error: error.message || "An unexpected error occured" });
    }
}

export const registerController = async(
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const validateData = registerSchema.parse(req.body)

        await registerService(validateData)
        return res.status(201).json({message: "User registered successfully"})
    } catch (error) {
        if (error instanceof ZodError) {
            return res.status(400).json({ errors: error.flatten().fieldErrors });
        }

        const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred";
        return res.status(400).json({ error: errorMessage });
    }
}