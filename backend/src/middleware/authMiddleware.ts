import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { TokenPayload } from "../types/express"; // adjust path as needed

const JWT_SECRET = "super_Secret_Key_In_Use";

// 1. Authentication Middleware: Verifies the JWT token structure and validity
export const verifyToken = (req: Request, res: Response, next: NextFunction) => {
    // Expecting header standard format: "Bearer <YOUR_JWT_TOKEN>"
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Access denied. No valid token provided." });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, JWT_SECRET) as TokenPayload;
        
        // Attach decoded payload directly into request object for subsequent steps
        req.user = decoded; 
        
        next();
    } catch (error) {
        return res.status(403).json({ message: "Invalid or expired token." });
    }
};

// 2. Authorization Middleware: Restricts endpoints by dynamic roles array
export const authorizeRoles = (...allowedRoles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized. Authentication required." });
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ 
                message: `Forbidden. Your role as (${req.user.role}) does not have access here.` 
            });
        }

        next();
    };
};
