

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.chat import router as chat_router

app = FastAPI(
    title="FinBase Customer Support Assistant",
    description="AI-powered FinTech Customer Support API",
    version="1.0.0"
)

# Allow local React frontend to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173",
    "https://finbase-ai-frontend.vercel.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(chat_router, prefix="/api", tags=["Chat"])

@app.get("/")
def home():

    return {
        "message": "FinBase API is running successfully!"
    }


@app.get("/health")
def health_check():

    return {
        "status": "healthy"
    }