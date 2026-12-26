
import os
from pathlib import Path

import chromadb
from sentence_transformers import SentenceTransformer
from google import genai
from dotenv import load_dotenv


# 1. Find the main project folder
PROJECT_ROOT = Path(__file__).resolve().parents[3]

# 2. Load environment variables
load_dotenv(PROJECT_ROOT / ".env")

API_KEY = os.getenv("GEMINI_API_KEY")

if not API_KEY:
    raise ValueError("GEMINI_API_KEY not found in .env file")


# 3. Initialize Gemini
gemini_client = genai.Client(api_key=API_KEY)

GEMINI_MODEL = "gemini-3.5-flash-lite"


# 4. Load embedding model
embedding_model = SentenceTransformer("all-MiniLM-L6-v2")


# 5. Connect to existing ChromaDB
VECTOR_DB_PATH = PROJECT_ROOT / "vector_store"

chroma_client = chromadb.PersistentClient(
    path=str(VECTOR_DB_PATH)
)

collection = chroma_client.get_collection(
    name="finbase_knowledge_base"
)


# 6. Retrieve relevant information
def retrieve_context(question, top_k=4):

    query_embedding = embedding_model.encode(question).tolist()

    results = collection.query(
        query_embeddings=[query_embedding],
        n_results=top_k
    )

    retrieved_chunks = []

    if not results["documents"] or not results["documents"][0]:
        return retrieved_chunks

    for i in range(len(results["documents"][0])):

        chunk = {
            "text": results["documents"][0][i],
            "source": results["metadatas"][0][i]["source"],
            "page": results["metadatas"][0][i]["page"],
            "category": results["metadatas"][0][i]["category"]
        }

        retrieved_chunks.append(chunk)

    return retrieved_chunks


# 7. Generate answer using Gemini
def answer_question(question):

    retrieved_chunks = retrieve_context(question, top_k=4)

    if not retrieved_chunks:

        return {
            "answer": "Sorry, I could not find relevant information in the FinBase knowledge base.",
            "sources": [],
            "grounded": False
        }

    context = ""

    for i, chunk in enumerate(retrieved_chunks):

        context += f"""
        Context {i + 1}
        Source: {chunk['source']}
        Page: {chunk['page']}
        Category: {chunk['category']}
        Content: {chunk['text']}
        """

    prompt = f"""
    You are FinBase, an AI-powered financial customer support assistant.

    Answer the customer's question using ONLY the retrieved context below.

    Instructions:
    1. Do not invent financial information.
    2. Do not use outside knowledge.
    3. Preserve financial values and conditions accurately.
    4. If the answer is not available in the context, clearly say so.
    5. Do not invent document names or page numbers.

    Retrieved Context:
    {context}

    Customer Question:
    {question}

    Provide a clear and helpful answer.
    """

    response = gemini_client.models.generate_content(
        model=GEMINI_MODEL,
        contents=prompt
    )

    answer = response.text

    if not answer:
        raise RuntimeError("Gemini returned an empty response.")

    # Build sources from actual retrieved metadata
    sources = []

    seen_sources = set()

    for chunk in retrieved_chunks:

        source_key = (
            chunk["source"],
            chunk["page"]
        )

        if source_key not in seen_sources:

            sources.append({
                "document": chunk["source"],
                "page": chunk["page"],
                "category": chunk["category"]
            })

            seen_sources.add(source_key)

    return {
        "answer": answer,
        "sources": sources,
        "grounded": True
    }
