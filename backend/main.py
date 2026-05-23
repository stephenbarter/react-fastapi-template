import os
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import anthropic

load_dotenv()

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

client = anthropic.Anthropic(api_key=os.environ["ANTHROPIC_API_KEY"])


class PromptRequest(BaseModel):
    prompt: str


@app.get("/")
def root():
    return {"status": "ok"}


@app.get("/data")
def get_data():
    # Replace with real data logic
    return {"labels": ["A", "B", "C"], "values": [10, 42, 28]}


@app.post("/ask")
def ask_claude(req: PromptRequest):
    message = client.messages.create(
        model="claude-sonnet-4-6",
        max_tokens=1024,
        messages=[{"role": "user", "content": req.prompt}],
    )
    return {"response": message.content[0].text}
