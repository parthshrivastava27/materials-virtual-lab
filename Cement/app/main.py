"""
Main FastAPI application for the Virtual Materials Lab - Concrete Compressive Strength Predictor.
"""

import json
import traceback
from contextlib import asynccontextmanager
from pathlib import Path

import joblib
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import predict


# Global variables for model and metadata
# These will be populated during app startup
app_model = None
app_metadata = None


@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Lifespan context manager for app startup and shutdown events.
    
    On startup:
    - Loads the concrete_model.joblib (trained ML pipeline)
    - Loads the concrete_model_metadata.json
    - Stores them in app.state for use by endpoint handlers
    
    On shutdown:
    - Gracefully closes resources (if any)
    """
    # Startup
    models_dir = Path(__file__).resolve().parent.parent / "models"
    print(f"\n📂 Models directory: {models_dir}")
    print(f"   Exists: {models_dir.exists()}")
    
    try:
        # Load the trained model pipeline
        model_path = models_dir / "concrete_model.joblib"
        print(f"📦 Loading model from: {model_path}")
        print(f"   File exists: {model_path.exists()}")
        app.state.model_pipeline = joblib.load(model_path)
        print(f"✓ Model loaded successfully")
    except Exception as e:
        print(f"✗ Failed to load model: {e}")
        traceback.print_exc()
        app.state.model_pipeline = None
    
    try:
        # Load model metadata
        metadata_path = models_dir / "concrete_model_metadata.json"
        print(f"📋 Loading metadata from: {metadata_path}")
        print(f"   File exists: {metadata_path.exists()}")
        with open(metadata_path, "r") as f:
            app.state.metadata = json.load(f)
        print(f"✓ Metadata loaded successfully")
    except Exception as e:
        print(f"✗ Failed to load metadata: {e}")
        traceback.print_exc()
        app.state.metadata = None
    
    yield
    
    # Shutdown
    print("Application shutting down...")


# Initialize FastAPI app with lifespan
app = FastAPI(
    title="Virtual Materials Lab - Concrete Strength Predictor",
    description="API for predicting concrete compressive strength based on mix design",
    version="1.0.0",
    lifespan=lifespan,
)

# Enable CORS middleware for all origins (can be restricted later)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allow all methods
    allow_headers=["*"],  # Allow all headers
)

# Include the prediction router
app.include_router(predict.router)


@app.get("/")
async def health_check() -> dict:
    """
    Health check endpoint.
    
    Returns:
        dict: Status and lab identifier
    """
    return {
        "status": "ok",
        "lab": "Concrete Compressive Strength Predictor",
    }


@app.get("/metadata")
async def get_metadata() -> dict:
    """
    Get the full contents of concrete_model_metadata.json.
    
    Returns:
        dict: Complete metadata from the model metadata file
        
    Raises:
        HTTPException: If metadata is not loaded
    """
    if app.state.metadata is None:
        return {"error": "Metadata not available"}
    
    return app.state.metadata
