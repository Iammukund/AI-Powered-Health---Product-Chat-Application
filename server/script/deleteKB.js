import { chromaClient } from "../services/chromaClient.js";

async function deleteCollection() {
    const names = ["health_kb","product_kb"];

    for(const name of names){
        try {
            await chromaClient.deleteCollection({name});
            console.log(`Deleted: ${name}`)
        } catch (error) {
            console.log(`No existing collection for : ${name}` )
        }
        
    }

    console.log("Cleanup Done")
    process.exit(0);
}

deleteCollection();