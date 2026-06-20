from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.routes.analytics import router as analytics_router
from app.routes.prediction import router as prediction_router

app = FastAPI(
    title="Complaint Classification API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount(
    "/assets",
    StaticFiles(directory="assets"),
    name="assets"
)

app.include_router(analytics_router)
app.include_router(prediction_router)


@app.get("/")
def root():
    return {
        "message": "Complaint Classification API"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }