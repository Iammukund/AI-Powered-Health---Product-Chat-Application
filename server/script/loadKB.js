import dotenv from 'dotenv';
import { getOrCreateCollection } from '../services/collection.js';
import { embedder } from '../services/ollamaEmbeddings.js';
dotenv.config();

const healthDocs = [
  { id: "h1", title: "Hydration", content: "Drinking enough water daily supports digestion, metabolism, and mental clarity." },
  { id: "h2", title: "Exercise", content: "Regular physical activity improves immunity, heart health, mood, and sleep quality." },
  { id: "h3", title: "Sleep", content: "Adults require 7-9 hours of sleep to support brain function, recovery, and hormones." },
  { id: "h4", title: "Balanced Diet", content: "A diet rich in fruits, vegetables, whole grains, and protein supports long-term health." },
  { id: "h5", title: "Stress Management", content: "Deep breathing, meditation, and breaks help reduce cortisol and improve focus." },
  { id: "h6", title: "Heart Health", content: "Reducing salt, avoiding smoking, and regular exercise lowers heart disease risk." },
  { id: "h7", title: "Diabetes Awareness", content: "Monitoring sugar intake and staying active helps reduce diabetes risk." },
  { id: "h8", title: "Gut Health", content: "Probiotics, fiber-rich foods, and hydration support healthy digestion." },
  { id: "h9", title: "Bone Health", content: "Calcium, Vitamin D, and weight-bearing exercise strengthen bones." },
  { id: "h10", title: "Mental Health", content: "Talking to others and keeping a healthy routine improves emotional well-being." }
];

const productDocs = [
  { id: "p1", title: "Multivitamin", content: "A daily multivitamin provides essential nutrients that support immunity and overall health." },
  { id: "p2", title: "BP Monitor", content: "A digital blood pressure monitor allows accurate home blood pressure tracking." },
  { id: "p3", title: "Vitamin D3", content: "Vitamin D3 supports bone strength, immunity, and mood regulation." },
  { id: "p4", title: "Fish Oil", content: "Omega-3 fish oil capsules support heart, brain, and joint health." },
  { id: "p5", title: "Protein Powder", content: "Protein powder helps muscle recovery, strength, and weight management." },
  { id: "p6", title: "Glucometer", content: "A glucometer helps monitor blood glucose levels for diabetes management." },
  { id: "p7", title: "Nebulizer Machine", content: "A nebulizer delivers medication directly into the lungs for asthma or congestion." },
  { id: "p8", title: "Pulse Oximeter", content: "A pulse oximeter measures blood oxygen levels and pulse rate." },
  { id: "p9", title: "Thermometer", content: "A digital thermometer provides fast and accurate body temperature readings." },
  { id: "p10", title: "Electrolyte Powder", content: "Electrolyte supplements help restore hydration and mineral balance after exercise or illness." }
];

async function upsertCollection(name,docs) {
    const collection = await getOrCreateCollection(name);

    const ids = docs.map(d => d.id);
    const documents = docs.map(d => d.content);
    const metadatas = docs.map(d => ({title: d.title}));

    console.log("Generating embeddings for", name, "...")
    const embeddings = await embedder.embedDocuments(documents);
    console.log("Embedding length", embeddings.length);

    console.log("first vector length", embeddings[0]?.length);

    console.log("Adding to chroma collection:", name)

    await collection.add({
        ids,
        embeddings,
        documents,
        metadatas
    });
    console.log("Added Successfully", name);

    console.log(`Seeded: ${name}`)
    
    
}

async function run(){
    await upsertCollection("health_kb",healthDocs)
    await upsertCollection("product_kb",productDocs)

    console.log("KB seeded complete...")
    process.exit(0);

}

run();