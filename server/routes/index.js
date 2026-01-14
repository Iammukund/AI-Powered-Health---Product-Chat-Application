import express from "express";
import authRouter from "./authRoutes.js";
import { PrismaClient } from "@prisma/client";
import chatRouter from "./chatRoutes.js";

export const prisma = new PrismaClient({
    log: ["query"],
})

const rootRouter = express.Router();

rootRouter.use("/auth",authRouter)
rootRouter.use("/chat",chatRouter)

export default rootRouter;