
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.services.rag_service import answer_question

router = APIRouter()


class ChatRequest(BaseModel):

    question: str

    conversation_id: str = "default"


@router.post("/chat")
def chat(request: ChatRequest):

    question = request.question.strip()

    if not question:

        raise HTTPException(
            status_code=400,
            detail="Question cannot be empty."
        )

    try:

        result = answer_question(question)

        return result

    except Exception as e:

        print("Chat API Error:", str(e))

        raise HTTPException(
            status_code=500,
            detail="Unable to generate an answer. Please try again."
        )
