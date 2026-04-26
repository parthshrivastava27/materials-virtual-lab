import { useState } from 'react';

const DEFAULT_VALUES = {
  cement: 350,
  blast_furnace_slag: 0,
  fly_ash: 0,
  water: 175,
  superplasticizer: 6,
  coarse_aggregate: 1050,
  fine_aggregate: 800,
  age: 28,
};

const RANGES = {
  cement: [100, 540],
  blast_furnace_slag: [0, 360],
  fly_ash: [0, 200],
  water: [120, 250],
  superplasticizer: [0, 32],
  coarse_aggregate: [800, 1150],
  fine_aggregate: [594, 992],
  age: [1, 365],
};

const UNITS = {
  cement: 'kg/m³',
  blast_furnace_slag: 'kg/m³',
  fly_ash: 'kg/m³',
  water: 'kg/m³',
  superplasticizer: 'kg/m³',
  coarse_aggregate: 'kg/m³',
  fine_aggregate: 'kg/m³',
  age: 'days',
};

const LABELS = {
  cement: 'Cement',
  blast_furnace_slag: 'Blast Furnace Slag',
  fly_ash: 'Fly Ash',
  water: 'Water',
  superplasticizer: 'Superplasticizer',
  coarse_aggregate: 'Coarse Aggregate',
  fine_aggregate: 'Fine Aggregate',
  age: 'Age (Curing)',
};

export default function InputPanel({ inputs, onInputChange, onPredict, onReset, loading }) {
  return (
    <div className="card input-card">
      <h2 className="card-title">Mix Ingredients</h2>

      <div className="sliders-container">
        {Object.entries(LABELS).map(([key, label]) => {
          const [min, max] = RANGES[key];
          const value = inputs[key];
          const percentage = ((value - min) / (max - min)) * 100;

          return (
            <div key={key} className="slider-group">
              <div className="slider-header">
                <label>{label}</label>
                <span className="slider-value">{value} {UNITS[key]}</span>
              </div>

              <div className="slider-wrapper">
                <input
                  type="range"
                  min={min}
                  max={max}
                  value={value}
                  onChange={(e) => onInputChange(key, Number(e.target.value))}
                  className="slider"
                  style={{
                    background: `linear-gradient(to right, var(--accent) 0%, var(--accent) ${percentage}%, var(--surface-2) ${percentage}%, var(--surface-2) 100%)`,
                  }}
                />
              </div>

              <input
                type="number"
                min={min}
                max={max}
                value={value}
                onChange={(e) => onInputChange(key, Number(e.target.value))}
                className="number-input"
              />
            </div>
          );
        })}
      </div>

      <div className="button-group">
        <button
          className="btn btn-primary"
          onClick={onPredict}
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="spinner"></span>
              Predicting...
            </>
          ) : (
            'Predict Strength'
          )}
        </button>
        <button
          className="btn btn-ghost"
          onClick={onReset}
        >
          Reset to M25
        </button>
      </div>
    </div>
  );
}
