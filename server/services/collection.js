
import {chromaClient} from "./chromaClient.js"

const EMBEDDING_DIMENSION = 1024;

export async function getOrCreateCollection(name){
    const collections = await chromaClient.listCollections();
    const exists = collections.find(c => c.name === name);

    if(exists) {
        if(exists.metadata?.embedding_dimension !== EMBEDDING_DIMENSION){
            console.log(`Dimension mismatch, deleting collection :${name}`)
            await chromaClient.deleteCollection({name});
            
        }else{
            return chromaClient.getCollection({name});
        }
    }
    console.log(`Creating Collection : ${name}`)

    return chromaClient.createCollection({
        name,
        metadata: {
            "hnsw:space": "cosine",
            "embedding_dimension": EMBEDDING_DIMENSION,
            "allow_embedding_collection":true
        }
    });
}