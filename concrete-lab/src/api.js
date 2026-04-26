const BASE_URL = 'http://localhost:8000';

/**
 * Fetch metadata from the backend
 * @returns {Promise<Object>} Model metadata with R², RMSE, MAE, version
 */
export async function fetchMetadata() {
  try {
    const response = await fetch(`${BASE_URL}/metadata`);
    if (!response.ok) throw new Error('Failed to fetch metadata');
    return response.json();
  } catch (error) {
    console.error('Error fetching metadata:', error);
    throw error;
  }
}

/**
 * Predict concrete strength for given mix ingredients
 * @param {Object} inputs - Mix ingredients
 * @returns {Promise<Object>} Prediction with strength, engineered features, model version
 */
export async function predictStrength(inputs) {
  try {
    const response = await fetch(`${BASE_URL}/predict`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inputs),
    });
    if (!response.ok) throw new Error('Prediction failed');
    return response.json();
  } catch (error) {
    console.error('Error predicting strength:', error);
    throw error;
  }
}

/**
 * Predict curing timeline - calls predictStrength for multiple ages
 * @param {Object} baseInputs - Base mix ingredients (without age)
 * @returns {Promise<Array>} Array of {age, strength} objects
 */
export async function predictCuringTimeline(baseInputs) {
  const ages = [1, 3, 7, 14, 28, 56, 90, 180];
  
  try {
    const predictions = await Promise.all(
      ages.map(age =>
        predictStrength({ ...baseInputs, age }).then(result => ({
          age,
          strength: result.predicted_strength_mpa,
        }))
      )
    );
    return predictions;
  } catch (error) {
    console.error('Error predicting curing timeline:', error);
    throw error;
  }
}
