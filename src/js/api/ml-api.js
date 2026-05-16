const API_URL =
  'https://ebay-backache-perish.ngrok-free.dev/predict'

export async function getPrediction() {

  try {

    const response =
      await fetch(
        API_URL,
        {
          headers: {
            'ngrok-skip-browser-warning':
              'true'
          }
        }
      )

    const data =
      await response.json()

    return data

  }

  catch (error) {

    console.error(
      'ML API Error:',
      error
    )

    return {

      current_rainfall: 0,

      current_water_level: 4.4,

      predicted_discharge_2h: 180,

      predicted_inundation: 1.4,

      risk_status: 'WASPADA',

      risk_score: 0.72,

      confidence: 91

    }

  }

}