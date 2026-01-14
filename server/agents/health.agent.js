import { getOrCreateCollection } from "../services/collection.js";
import { ollamaChat } from "../services/ollama.js";
import { embedder } from "../services/ollamaEmbeddings.js";

const COLLECTION_NAME= "health_kb";

export async function handleHealthQuery(query) {
    console.log("health query debug");
    console.log("User Query",query);

    const queryEmbedding = await embedder.embedQuery(query);
    console.log("Query embedding length", queryEmbedding.length);

    const collection = await getOrCreateCollection(COLLECTION_NAME);
    console.log("Collection loaded:",COLLECTION_NAME);

    const result = await collection.query({
        queryEmbeddings: [queryEmbedding],
        nResults:3,
        include:["documents","metadatas","distances"]
    })
    
    const docs = result.documents?.[0] || [];
    const metas = result.metadatas?.[0] || [];
    const dist = result.distances?.[0] || [];

    console.log("Retreived Docs", docs.length);
    console.log("Distances:",dist);

    if(!docs.length){
        console.log("No matching documents found");
        return{
            fromKB: false,
            answer: "I don't have information in my knowledge base",
            agent:"health"
        }
    }
     
    const context = docs
    .map((doc,i) => `### ${metas[i]?.title}\n${doc}`)
    .join("\n\n");

    console.log("Final context passed to LLM:")
    console.log(context);

    const messages = [
        {role:"system", content:"Use ONLY the context. No extra medical advice"},
        {role:"user", content:`Context:\n${context}\n\nQuestion:${query}`}
    ]

    const reply = await ollamaChat(messages);
    console.log("Final LLM response",reply);

    return {fromKB:true, answer:reply, agent: "health"}
    
}