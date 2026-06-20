import joblib
import numpy as np

model = joblib.load("models/complaint_classifier.pkl")
vectorizer = joblib.load("models/tfidf_vectorizer.pkl")


def predict_category(text: str):

    vector = vectorizer.transform([text])

    prediction = model.predict(vector)[0]

    confidence = None

    if hasattr(model, "predict_proba"):
        probs = model.predict_proba(vector)[0]
        confidence = float(np.max(probs))

    return prediction, confidence