import express from "express";
import { chatController } from "../controllers/chatController.js";

const chatRouter = express.Router();

chatRouter.post("/chatAgent",chatController)

export default chatRouter;