import { UserRole } from "../models/User"

export interface TokenPayload {
    userId: string;
    username: string;
    role: UserrRole;
}

declare global {
    namespace Express {
        interface Request {
            user?: TokenPayload;
        }
    }
}