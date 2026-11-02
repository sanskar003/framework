import { comparePassword, hashPassword } from "../lib/authBycript";
import User from "../models/User"
import jwt from "jsonwebtoken"

const JWT_SECRET = "super_Secret_Key_In_Use"

interface IUserDataLogin {
    username: string;
    password: string;
}
export const loginService = async (userData: IUserDataLogin) => {
    const {username, password} = userData;

    const user = await User.findOne({username})
    if(!user){
        throw new Error("User not found");
    }

    const isMatch = await comparePassword(password, user.password)
    if(!isMatch){
        throw new Error("Invalid username or password")
    }

    const token = jwt.sign(
        { userId: user._id, username: user.username, role: user.role },
        JWT_SECRET,
        { expiresIn: "1d" }
    )

    return {token, user: {username: user.username, role: user.role}}
}


interface IUserDataRegister {
    username: string,
    email: string,
    password: string,
}
export const registerService = async(userData: IUserDataRegister) => {
    const {username, email, password} = userData;

    const existingUser = await User.findOne({ $or: [{email}, {username}] })
    if(existingUser){
        throw new Error("User or email is already taken")
    }

    const hashedPassword = await hashPassword(password)

    const newUser = new User({
        username,
        email,
        password: hashedPassword,
        role: "operator"
    })

    return await newUser.save();
}