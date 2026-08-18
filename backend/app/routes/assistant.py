"""
Property AI Assistant API Routes
"""

from fastapi import APIRouter, HTTPException
from app.schemas.assistant import AssistantChatRequest, AssistantChatResponse
from app.services.assistant_service import assistant_service

router = APIRouter(prefix="/api/assistant", tags=["Property AI Assistant"])


@router.post("/chat", response_model=AssistantChatResponse)
def chat_with_assistant(request: AssistantChatRequest):
    """
    Conversational Property Intelligence Assistant.
    Receives current user query, active property context, and returns insights.
    """
    try:
        return assistant_service.answer_query(
            message=request.message,
            property_context=request.property_context,
            chat_history=[m.model_dump() for m in request.chat_history] if request.chat_history else []
        )
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Assistant service error: {str(e)}"
        )


@router.get("/prompts")
def get_suggested_prompts():
    """Returns curated starter questions for the AI Property Assistant."""
    return {
        "prompts": [
            "Is this property expensive compared to the locality average?",
            "Why did the AI predict this specific price?",
            "What renovations can increase my property's market value the most?",
            "What happens to the price if I increase the area by 300 sq.ft?",
            "How does property age affect depreciation in this corridor?",
            "Should I buy this property as a long-term investment?",
            "Compare price rates in Hitec City vs Gachibowli."
        ]
    }
