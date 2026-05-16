import Chart from 'chart.js/auto'

export function createWaterChart(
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
        '08:00',
        '09:00',
        '10:00',
        '11:00'
      ],

      datasets: [
        {
          label: 'Water Level',
          data,
          borderColor: '#2E6BFF',
          tension: 0.4
        }
      ]
    }
  })
}
