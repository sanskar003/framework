import { Schema, model } from "mongoose";

export interface IUser {
    username: string
    email: string
    password: string
    role: "operator" | "supervisor" | "admin"
}

const userSchema = new Schema<IUser>({
    username: {
        type: String,
        required: true,
        unique: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        required: true,
        enum: ["operator", "supervisor", "admin"],
        default: "operator",
    }
}, {timestamps: true})

const User = model<IUser>("User", userSchema)
export default User