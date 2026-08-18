"""
Property AI Assistant Schemas
"""

from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field


class ChatMessage(BaseModel):
    role: str = Field(..., description="'user' or 'assistant'")
    content: str


class AssistantChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=2000, description="User's query to the AI Assistant")
    property_context: Optional[Dict[str, Any]] = Field(default=None, description="Active property input & prediction details")
    chat_history: Optional[List[ChatMessage]] = Field(default=[], description="Previous conversation turn history")


class SuggestedAction(BaseModel):
    label: str
    action_type: str  # "modify_feature", "compare", "what_if", "info"
    payload: Optional[Dict[str, Any]] = None


class AssistantChatResponse(BaseModel):
    response: str
    suggested_actions: Optional[List[SuggestedAction]] = None
    source: str = "AI Real Estate Intelligence Engine"
