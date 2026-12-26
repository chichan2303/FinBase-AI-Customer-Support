
# FinBase – AI-Powered FinTech Customer Support Assistant

FinBase is an AI-powered customer support chatbot designed to answer customer queries related to banking and financial services using Retrieval-Augmented Generation (RAG).

The application retrieves relevant information from financial PDF documents and generates context-aware answers with source references.

## Live Demo

- **Frontend:** https://finbase-ai-frontend.vercel.app/
- **Backend API:** https://finbase-ai-backend.onrender.com/
- **API Documentation:** https://finbase-ai-backend.onrender.com/docs

## Features

- AI-powered financial customer support
- Retrieval-Augmented Generation (RAG)
- PDF document processing
- Semantic search using vector embeddings
- Context-based answers using Gemini
- Source document and page references
- Interactive React chat interface
- FastAPI backend integration
- Grounded responses to reduce hallucinations

## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS

### Backend
- Python
- FastAPI
- Google Gemini API

### AI and RAG
- LangChain Text Splitters
- PyMuPDF
- Gemini Embeddings
- Sentence Transformers (used in the original notebook pipeline)
- ChromaDB

### Deployment
- GitHub
- Render
- Vercel

## Project Architecture

1. Financial PDF documents are collected.
2. PyMuPDF extracts text from PDF files.
3. Extracted text is cleaned and preprocessed.
4. Documents are divided into smaller chunks.
5. Gemini generates embeddings for document chunks.
6. ChromaDB stores the embeddings and document metadata.
7. User submits a question through the React frontend.
8. FastAPI receives the question.
9. Gemini generates a query embedding.
10. ChromaDB retrieves the most relevant chunks.
11. Gemini generates an answer using retrieved context.
12. The frontend displays the answer and source references.

## Project Structure

```text
FinBase-AI-Customer-Support/
│
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   │   └── chat.py
│   │   ├── services/
│   │   │   └── rag_service.py
│   │   └── main.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
├── data/
├── notebooks/
├── vector_store/
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone Repository

```bash
git clone https://github.com/chichan2303/FinBase-AI-Customer-Support.git
cd FinBase-AI-Customer-Support
```

### 2. Backend Setup

```bash
cd backend
pip install -r requirements.txt
```

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend:

```bash
uvicorn app.main:app --reload
```

Backend runs at:

http://127.0.0.1:8000

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

http://localhost:5173

## API Endpoint

### POST /api/chat

Request:

```json
{
  "question": "What are the foreclosure charges for personal loans?",
  "conversation_id": "session_001"
}
```

Response includes:
- answer
- sources
- grounded

## Security

- API keys are stored in environment variables.
- Environment files are excluded from Git.
- Financial answers are generated using retrieved document context.

## Future Enhancements

- Conversation history management
- Improved evaluation dashboard
- More financial document categories
- Enhanced response accuracy
- User authentication

## Author

**Chinmay Chandore**

GitHub: https://github.com/chichan2303

---

*Developed as part of the ARTH Python Full Stack Developer Assignment.*
