import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function getGradeBadge(mpa) {
  if (mpa < 20) return { grade: 'M15', color: '#ef4444' };
  if (mpa < 25) return { grade: 'M20', color: '#f97316' };
  if (mpa < 30) return { grade: 'M25', color: '#eab308' };
  if (mpa < 35) return { grade: 'M30', color: '#84cc16' };
  if (mpa < 40) return { grade: 'M35', color: '#22c55e' };
  if (mpa < 45) return { grade: 'M40', color: '#10b981' };
  return { grade: 'M45+', color: '#0891b2' };
}

export default function ResultPanel({ result, timeline }) {
  if (!result) {
    return (
      <div className="card result-card">
        <h2 className="card-title">Prediction Result</h2>
        <div className="empty-state">
          <p>Configure your mix and click Predict ↑</p>
        </div>
      </div>
    );
  }

  const mpa = result.predicted_strength_mpa;
  const { grade, color } = getGradeBadge(mpa);

  return (
    <div className="card result-card">
      <h2 className="card-title">Prediction Result</h2>

      <div className="result-main">
        <div className="strength-display">
          <div className="strength-number" style={{ color: 'var(--accent)' }}>
            {mpa.toFixed(2)}
          </div>
          <div className="strength-unit">MPa</div>
        </div>

        <div className="grade-badge" style={{ backgroundColor: color }}>
          {grade}
        </div>
      </div>

      {timeline && timeline.length > 0 && (
        <div className="timeline-section">
          <h3>Curing Timeline</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={timeline}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="age" stroke="var(--text-muted)" label={{ value: 'Age (days)', position: 'insideBottomRight', offset: -5 }} />
              <YAxis
                stroke="var(--text-muted)"
                domain={['auto', 'auto']}
                label={{ value: 'Strength (MPa)', angle: -90, position: 'insideLeft', offset: 10 }}
                />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--surface-2)',
                  border: '1px solid var(--border)',
                  color: 'var(--text)',
                }}
                formatter={(value) => [value.toFixed(2), 'MPa']}
              />
              <Line
                type="monotone"
                dataKey="strength"
                stroke="var(--accent)"
                dot={{ fill: 'var(--accent)', r: 4 }}
                strokeWidth={2}
                isAnimationActive={true}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {result.engineered_features && (
        <div className="analysis-grid">
          <h3>Mix Analysis</h3>
          <div className="stats-container">
            <StatCard
              label="Water-Cement Ratio"
              value={(result.engineered_features.water_cement_ratio || 0).toFixed(2)}
              unit=""
            />
            <StatCard
              label="Total Binder"
              value={(result.engineered_features.total_binder || 0).toFixed(0)}
              unit="kg/m³"
            />
            <StatCard
              label="Binder Ratio"
              value={(result.engineered_features.binder_ratio || 0).toFixed(2)}
              unit=""
            />
            <StatCard
              label="Aggregate Ratio"
              value={(result.engineered_features.aggregate_ratio || 0).toFixed(2)}
              unit=""
            />
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, unit }) {
  return (
    <div className="stat-card">
      <div className="stat-label">{label}</div>
      <div className="stat-value">
        {value}
        {unit && <span className="stat-unit">{unit}</span>}
      </div>
    </div>
  );
}
