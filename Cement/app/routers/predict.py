"""
Prediction router for concrete compressive strength predictions.
"""

import numpy as np
from fastapi import APIRouter, HTTPException
from fastapi.requests import Request

from app.schemas import ConcreteInput, PredictionResponse

router = APIRouter(
    prefix="/predict",
    tags=["predictions"]
)


@router.post("", response_model=PredictionResponse)
async def predict(input_data: ConcreteInput, request: Request) -> PredictionResponse:
    """
    Predict concrete compressive strength based on concrete mix composition and age.
    
    The endpoint:
    1. Receives 8 input parameters (cement, slag, fly_ash, water, superplasticizer, coarse_agg, fine_agg, age)
    2. Computes 4 engineered features from these inputs
    3. Constructs feature array in specific order
    4. Runs through the loaded ML pipeline
    5. Returns prediction with all intermediate data
    
    Args:
        input_data: ConcreteInput containing the 8 material parameters
        
    Returns:
        PredictionResponse with predicted strength, input values, engineered features, and model version
    """
    
    # Get the model and metadata from app state
    model_pipeline = request.app.state.model_pipeline
    metadata = request.app.state.metadata
    
    if model_pipeline is None:
        raise HTTPException(status_code=500, detail="Model not loaded")
    if metadata is None:
        raise HTTPException(status_code=500, detail="Metadata not loaded")
    
    # Store original input values for response
    input_dict = {
        "cement": input_data.cement,
        "blast_furnace_slag": input_data.blast_furnace_slag,
        "fly_ash": input_data.fly_ash,
        "water": input_data.water,
        "superplasticizer": input_data.superplasticizer,
        "coarse_aggregate": input_data.coarse_aggregate,
        "fine_aggregate": input_data.fine_aggregate,
        "age": input_data.age,
    }
    
    # Compute engineered features exactly as in training
    water_cement_ratio = input_data.water / input_data.cement
    total_binder = input_data.cement + input_data.blast_furnace_slag + input_data.fly_ash
    binder_ratio = total_binder / (total_binder + input_data.coarse_aggregate + input_data.fine_aggregate)
    aggregate_ratio = input_data.coarse_aggregate / input_data.fine_aggregate
    log_age = np.log1p(input_data.age)
    
    engineered_features_dict = {
        "water_cement_ratio": round(water_cement_ratio, 4),
        "total_binder": round(total_binder, 4),
        "binder_ratio": round(binder_ratio, 4),
        "aggregate_ratio": round(aggregate_ratio, 4),
        "log_age": round(log_age, 4),
    }
    
    # Build feature array in exact order: ['cement', 'blast_furnace_slag', 'fly_ash', 'water',
    # 'superplasticizer', 'coarse_aggregate', 'fine_aggregate', 'water_cement_ratio',
    # 'total_binder', 'binder_ratio', 'aggregate_ratio', 'log_age']
    feature_array = np.array([
        [
            input_data.cement,
            input_data.blast_furnace_slag,
            input_data.fly_ash,
            input_data.water,
            input_data.superplasticizer,
            input_data.coarse_aggregate,
            input_data.fine_aggregate,
            water_cement_ratio,
            total_binder,
            binder_ratio,
            aggregate_ratio,
            log_age,
        ]
    ])
    
    # Run prediction through the model pipeline
    prediction = model_pipeline.predict(feature_array)[0]
    predicted_strength = round(prediction, 2)
    
    # Get model version from metadata
    model_version = metadata.get("version", "unknown")
    
    return PredictionResponse(
        predicted_strength_mpa=predicted_strength,
        input_received=input_dict,
        engineered_features=engineered_features_dict,
        model_version=model_version,
    )
