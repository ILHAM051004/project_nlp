from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

df = pd.read_csv("wisata.csv")

class ChatRequest(BaseModel):
    message: str

@app.get("/")
def root():
    return {"message":"Wisata AI API"}

@app.post("/chat")
def chat(req: ChatRequest):

    message = req.message.lower()

    wisata_keywords = [
        "wisata",
        "pantai",
        "gunung",
        "danau",
        "religi",
        "museum",
        "alam",
        "liburan",
        "travel"
    ]

    valid = any(
        keyword in message
        for keyword in wisata_keywords
    )

    if not valid:
        return {
            "answer":
            "Maaf, saya hanya dapat menjawab pertanyaan terkait wisata Indonesia."
        }

    hasil = df.head(5)

    jawaban = "Berikut rekomendasi wisata:\n\n"

    for _, row in hasil.iterrows():

        jawaban += (
            f"📍 {row['nama_wisata']}\n"
            f"⭐ {row['rating']}\n"
            f"🏙️ {row['kota_kabupaten']}\n\n"
        )

    return {
        "answer": jawaban
    }