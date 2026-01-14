import { handleQuery } from "../agents/router.agent.js";


export const chatController = async (req, res) =>{
   try {
    const {message} = req.body;

    if(!message){
        return res.status(400).json({message:"Message is required"})
    }

    const response = await handleQuery(message);
    
    return res.status(200).json({
        success:true,
        answer: response.answer,
        fromKB: response.fromKB || false,
        agent: response.agent || "unknown"
    })
   } catch (error) {
     return res.status(500).json({
        message:"Chat Error",
        error: error.message
     })
   }
}