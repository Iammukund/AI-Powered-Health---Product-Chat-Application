import { getOrCreateCollection } from "../services/collection.js";


async function checkCollection(){
    const collections =  ["health_kb","product_kb"];

    for(const name of collections){
        const col = await getOrCreateCollection(name);

        const data = await col.get({
            include:["documents","metadatas","embeddings"]
        })

        console.log(`Collection: ${name}`);
        console.log(JSON.stringify(data,null,2));
    }
}

checkCollection();