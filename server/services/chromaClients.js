import {ChromaClient} from 'chromadb'

export const chromaClient = new ChromaClient({
    baseUrl: 'http://localhost:8000'
})
