import { useState, useEffect } from 'react';
import { fetchMetadata, predictStrength, predictCuringTimeline } from './api';
import InputPanel from './components/InputPanel';
import ResultPanel from './components/ResultPanel';
import './App.css';

const DEFAULT_INPUTS = {
  cement: 350,
  blast_furnace_slag: 0,
  fly_ash: 0,
  water: 175,
  superplasticizer: 6,
  coarse_aggregate: 1050,
  fine_aggregate: 800,
  age: 28,
};

const M25_INPUTS = {
  cement: 350,
  blast_furnace_slag: 0,
  fly_ash: 0,
  water: 175,
  superplasticizer: 6,
  coarse_aggregate: 1050,
  fine_aggregate: 800,
  age: 28,
};

function FlaskLogo() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 8h12" />
      <path d="M6 8c0 0 0-2 2-3s8-3 10-3c2 0 2 3 2 3s2 2 2 6c0 4-1 8-3 9s-8 2-10 2-8-1-10-2-3-5-3-9c0-4 2-6 2-6z" />
      <path d="M10 16v3" />
      <path d="M14 16v3" />
    </svg>
  );
}

export default function App() {
  const [inputs, setInputs] = useState(DEFAULT_INPUTS);
  const [result, setResult] = useState(null);
  const [timeline, setTimeline] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [metadata, setMetadata] = useState(null);

  // Load metadata on mount
  useEffect(() => {
    const loadMetadata = async () => {
      try {
        const data = await fetchMetadata();
        setMetadata(data);
      } catch (err) {
        console.error('Failed to load metadata:', err);
        setError('Failed to load model metadata');
      }
    };
    loadMetadata();
  }, []);

  const handleInputChange = (field, value) => {
    const [min, max] = {
      cement: [100, 540],
      blast_furnace_slag: [0, 360],
      fly_ash: [0, 200],
      water: [120, 250],
      superplasticizer: [0, 32],
      coarse_aggregate: [800, 1150],
      fine_aggregate: [594, 992],
      age: [1, 365],
    }[field];

    const clampedValue = Math.max(min, Math.min(max, value));
    setInputs(prev => ({ ...prev, [field]: clampedValue }));
  };

  const handlePredict = async () => {
    setLoading(true);
    setError(null);
    try {
      const [predictionResult, timelineData] = await Promise.all([
        predictStrength(inputs),
        predictCuringTimeline(inputs),
      ]);
      setResult(predictionResult);
      setTimeline(timelineData);
    } catch (err) {
      setError(err.message || 'Failed to make prediction');
      console.error('Prediction error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setInputs(M25_INPUTS);
    setResult(null);
    setTimeline(null);
    setError(null);
  };

  return (
    <div className="app">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo">
            <FlaskLogo />
          </div>
          <div className="sidebar-title">Virtual Materials Lab</div>
          <div className="sidebar-subtitle">Concrete Lab</div>
        </div>

        {metadata && (
          <div className="model-stats">
            <div className="stat">
              <span className="label">R² (Test)</span>
              <span className="value">{(metadata.test_r2 || 0).toFixed(4)}</span>
            </div>
            <div className="stat">
              <span className="label">R² (CV)</span>
              <span className="value">{(metadata.cv_mean_r2 || 0).toFixed(4)}</span>
            </div>
            <div className="stat">
              <span className="label">CV Std</span>
              <span className="value">± {(metadata.cv_std || 0).toFixed(4)}</span>
            </div>
            <div className="stat">
              <span className="label">Version</span>
              <span className="value">{metadata.version || 'N/A'}</span>
            </div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <div className="page-header">
          <h1>Mix Designer</h1>
          {error && <div className="error-message">{error}</div>}
        </div>

        <div className="panels-container">
          <InputPanel
            inputs={inputs}
            onInputChange={handleInputChange}
            onPredict={handlePredict}
            onReset={handleReset}
            loading={loading}
          />
          <ResultPanel result={result} timeline={timeline} />
        </div>
      </main>
    </div>
  );
}
