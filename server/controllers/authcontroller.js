import { prisma } from "../routes/index.js";
import {compareSync, hashSync} from "bcrypt"
import { LoginSchema, RegisterSchema } from "../schema/user.js";
import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config();

export const RegisterController = async (req, res) => {
    try {
        const userSchema = RegisterSchema.parse(req.body);
        console.log(userSchema)
        
        if(!userSchema.name || !userSchema.email || !userSchema.password){
            return res.status(400).json({
                success: false,
                message: "Please fill all the fields"
            })
        }

        const existingUser = await prisma.user.findUnique({
            where:{
                email:userSchema.email
            }
        })

        if(existingUser){
            return res.status(400).json({
                success: false,
                message: "User already exists"
            })

        }
        
        const hashPassword = hashSync(userSchema.password,10);

        const newUser = await prisma.user.create({
            data:{
                name:userSchema.name,
                email:userSchema.email,
                password:hashPassword
            }
        })

        return res.status(201).json({
            success: true,
            message: "User created successfully",
            data: newUser
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }
}

export const LoginController = async (req, res) => {
    try {
        const userSchema = LoginSchema.parse(req.body);
        console.log(userSchema)
        
        if(!userSchema.email || !userSchema.password){
            return res.status(400).json({
                success: false,
                message: "Please fill all the fields"
            })
        }

        const existingUser = await prisma.user.findUnique({
            where:{
                email:userSchema.email
            }
        })

        if(!existingUser){
            return res.status(404).json({
                success: false,
                message: "User not found"
            })

        }

        const isPasswordValid = compareSync(userSchema.password, existingUser.password)

        if(!isPasswordValid){
            return res.status(400).json({
                success: false,
                message: "Invalid credentials"
            })
        }

        const token = jwt.sign({id:existingUser.id},process.env.JWT_SECRET,{expiresIn:"1d"})

        return res.status(200).json({
            success: true,
            message: "User logged in successfully",
            token: token,
            existingUser
        })
  
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }
}

export const getUserController = async (req, res) => {
    try {
        const userId = req.user.id;
        
        const user = await prisma.user.findUnique({
            where:{
                id:userId
            }
        })

        return res.status(200).json({
            success: true,
            message: "User fetched successfully",
            data: user
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }
}