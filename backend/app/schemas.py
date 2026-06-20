from pydantic import BaseModel


class PredictionRequest(BaseModel):
    text: str


class PredictionResponse(BaseModel):
    category: str
    confidence: float
    sentiment: str
    sentiment_score: float