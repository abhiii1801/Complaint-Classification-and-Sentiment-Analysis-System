from nltk.sentiment import SentimentIntensityAnalyzer

sia = SentimentIntensityAnalyzer()

NEGATIVE_WORDS = {
    "fraud",
    "unauthorized",
    "refused",
    "charged",
    "stolen",
    "scam",
    "denied",
    "frustrated",
    "disappointed",
    "unresolved",
    "ignored"
}

POSITIVE_WORDS = {
    "resolved",
    "approved",
    "helpful",
    "excellent",
    "professional",
    "refund",
    "refunded",
    "corrected"
}


def predict_sentiment(text: str):

    text_lower = text.lower()

    compound = sia.polarity_scores(text)["compound"]

    adjusted = compound

    for word in NEGATIVE_WORDS:
        if word in text_lower:
            adjusted -= 0.2

    for word in POSITIVE_WORDS:
        if word in text_lower:
            adjusted += 0.2

    adjusted = max(-1.0, min(1.0, adjusted))

    if adjusted >= 0.15:
        sentiment = "Positive"
    elif adjusted <= -0.15:
        sentiment = "Negative"
    else:
        sentiment = "Neutral"

    return sentiment, round(adjusted, 4)