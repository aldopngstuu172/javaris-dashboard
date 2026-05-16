import Chart from 'chart.js/auto'

export function createRainfallChart(
  canvasId,
  data
) {

  const ctx =
    document.getElementById(
      canvasId
    )

  return new Chart(ctx, {

    type: 'bar',

    data: {

      labels: [
        '08:00',
        '09:00',
        '10:00',
        '11:00'
      ],

      datasets: [
        {
          label: 'Rainfall',
          data,
          backgroundColor: '#42C5FF'
        }
      ]
    }
  })
}
