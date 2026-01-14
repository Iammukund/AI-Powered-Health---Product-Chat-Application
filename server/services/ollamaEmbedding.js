import {OllamaEmbeddings} from "@langchain/ollama";
import { EMBED_MODEL } from "./ollama.js";
import dotenv from 'dotenv';
dotenv.config();

export const embedder = new OllamaEmbeddings({
    model: EMBED_MODEL,
    baseUrl: process.env.OLLAMA_URL
})
