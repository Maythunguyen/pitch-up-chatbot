
from fastapi import FastAPI
from pydantic import BaseModel
from service import get_agent_reply
from database import get_all_venues



app = FastAPI(title="PitchUp AI Chatbot API")


class ChatRequest(BaseModel):
    message: str
    session_id: str = "default"


@app.post("/chat")
async def chat(request: ChatRequest):
    reply = get_agent_reply(request.message, request.session_id)
    return {"reply": reply}

@app.get("/venues")
async def venues():
    return {"venues": get_all_venues()}

@app.get("/health")
async def health():
    return {
        "status": "ok",
        "model": "llama-3.3-70b-versatile",
        "framework": "langchain + langgraph"
    }