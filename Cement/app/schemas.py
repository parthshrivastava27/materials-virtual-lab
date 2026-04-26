"""
Pydantic models for request/response validation.
"""

from typing import Dict
from pydantic import BaseModel, Field


class ConcreteInput(BaseModel):
    """
    Input schema for concrete compressive strength prediction.
    All values are in standard SI/construction units based on M25 Indian mix.
    """
    cement: float = Field(
        default=350.0,
        description="Cement content in kg/m³"
    )
    blast_furnace_slag: float = Field(
        default=0.0,
        description="Blast furnace slag content in kg/m³"
    )
    fly_ash: float = Field(
        default=0.0,
        description="Fly ash content in kg/m³"
    )
    water: float = Field(
        default=175.0,
        description="Water content in kg/m³"
    )
    superplasticizer: float = Field(
        default=6.0,
        description="Superplasticizer content in kg/m³"
    )
    coarse_aggregate: float = Field(
        default=1050.0,
        description="Coarse aggregate content in kg/m³"
    )
    fine_aggregate: float = Field(
        default=800.0,
        description="Fine aggregate content in kg/m³"
    )
    age: float = Field(
        default=28,
        description="Age of concrete in days"
    )


class PredictionResponse(BaseModel):
    """
    Response schema for prediction endpoint.
    """
    predicted_strength_mpa: float = Field(
        description="Predicted compressive strength in MPa (rounded to 2 decimal places)"
    )
    input_received: Dict[str, float] = Field(
        description="Original 8 input values received"
    )
    engineered_features: Dict[str, float] = Field(
        description="4 computed engineered features (rounded to 4 decimal places)"
    )
    model_version: str = Field(
        description="Model version from metadata"
    )
