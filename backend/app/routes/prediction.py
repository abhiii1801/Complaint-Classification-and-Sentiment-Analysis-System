from fastapi import APIRouter

from app.schemas import PredictionRequest
from app.services.classifier import predict_category
from app.services.sentiment import predict_sentiment

router = APIRouter()


@router.post("/predict")
def predict(payload: PredictionRequest):

    category, confidence = predict_category(
        payload.text
    )

    sentiment, score = predict_sentiment(
        payload.text
    )

    return {
        "category": category,
        "confidence": confidence,
        "sentiment": sentiment,
        "sentiment_score": score
    }