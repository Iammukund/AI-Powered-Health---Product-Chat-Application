import { ollamaGenerate } from "../services/ollama.js";
import { handleHealthQuery } from "./health.agent.js";
import { handleProductsQuery } from "./product.agent.js";

const classifyQuery = async (msg) => {
  const systemPrompt = `
You are a strict classifier. Categorize the user's query into exactly ONE category:

1. "health" — ONLY if the query is about:
   - human health
   - symptoms
   - diseases
   - exercise
   - nutrition
   - sleep
   - medicines
   - supplements
   - mental health
   - medical advice
   - healthcare guidance

2. "product" — ONLY if the query is about:
   - health-related devices (bp monitor, oximeter, glucometer, nebulizer)
   - supplements (vitamin d3, omega-3, protein powder)
   - medical equipment

3. "unknown" — if the query is:
   - about technology (laptops, mobiles, graphics settings)
   - coding or programming
   - career, job, exams
   - education
   - completely unrelated to human health

Rules:
- Respond with ONLY: health, product, or unknown
- No sentences. No punctuation. No extra text.
`;

  const prompt = `${systemPrompt}
User: ${msg}
Answer (one word)`;

  const res = await ollamaGenerate(prompt, { model: process.env.GEN_MODEL });
  const token = res.trim().toLowerCase() || "unknown";
  if (token === "health" || token === "product" || token === "unknown") {
    return token;
  }
  return token;
};

export const handleQuery = async (msg) => {
  const type = await classifyQuery(msg);

  if(type === "health") return await handleHealthQuery(msg);
  if(type === "product") return await handleProductsQuery(msg);

  if(type === "unknown"){
    return{
        success:false,
        answer:"I can answer only health questions or suggest products",
        fromKB: false,
        agent: "unknown"
    }
  }
};