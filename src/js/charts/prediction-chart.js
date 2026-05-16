import Chart from 'chart.js/auto'

export function createPredictionChart(
  canvasId,
  data
) {

  const ctx =
    document.getElementById(
      canvasId
    )

  return new Chart(ctx, {

    type: 'line',

    data: {

      labels: [
        'T+1',
        'T+2',
        'T+3',
        'T+4'
      ],

      datasets: [
        {
          label: 'Predicted Discharge',
          data,
          borderColor: '#FFD54A',
          tension: 0.4
        }
      ]
    }
  })
}
