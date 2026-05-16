import Chart from 'chart.js/auto'

/* =====================================
   GLOBAL CONFIG
===================================== */

const MAX_POINTS = 12

Chart.defaults.font.family =
  'Inter'

Chart.defaults.color =
  '#64748B'

/* =====================================
   ACTIVE MONITORING STATE
===================================== */

let monitoringEnabled =
  true

/* =====================================
   CHART STORAGE
===================================== */

let waterChart

let waterForecastChart

let dischargeChart

let inundationChart

/* =====================================
   COMMON OPTION
===================================== */

const commonOptions = {

  responsive: true,

  maintainAspectRatio: false,

  animation: {

    duration: 700,

    easing: 'easeOutQuart'

  },

  interaction: {

    mode: 'index',

    intersect: false

  },

  plugins: {

    legend: {

      labels: {

        color: '#475569',

        font: {

          size: 11,

          weight: '600'

        }

      }

    }

  },

  scales: {

    x: {

      ticks: {

        color: '#64748B',

        maxTicksLimit: 6

      },

      grid: {

        color:
          'rgba(148,163,184,0.12)'

      }

    },

    y: {

      ticks: {

        color: '#64748B'

      },

      grid: {

        color:
          'rgba(148,163,184,0.12)'

      }

    }

  }

}

/* =====================================
   CREATE LINE CHART
===================================== */

function createLineChart(
  elementId,
  label,
  borderColor,
  backgroundColor
) {

  const canvas =
    document.getElementById(
      elementId
    )

  if (!canvas)
    return null

  return new Chart(

    canvas,

    {

      type: 'line',

      data: {

        labels: [],

        datasets: [

          {

            label,

            data: [],

            borderColor,

            backgroundColor,

            fill: true,

            borderWidth: 3,

            tension: 0.42,

            pointRadius: 2,

            pointHoverRadius: 5

          }

        ]

      },

      options: commonOptions

    }

  )

}

/* =====================================
   CREATE BAR CHART
===================================== */

function createBarChart(
  elementId,
  label,
  backgroundColor
) {

  const canvas =
    document.getElementById(
      elementId
    )

  if (!canvas)
    return null

  return new Chart(

    canvas,

    {

      type: 'bar',

      data: {

        labels: [],

        datasets: [

          {

            label,

            data: [],

            backgroundColor,

            borderRadius: 10

          }

        ]

      },

      options: commonOptions

    }

  )

}

/* =====================================
   INITIALIZE CHARTS
===================================== */

export function initializeCharts() {

  waterChart =
    createLineChart(

      'waterChart',

      'Water Level',

      '#2563EB',

      'rgba(37,99,235,0.10)'

    )

  waterForecastChart =
    createLineChart(

      'waterForecastChart',

      'Forecast Water',

      '#8B5CF6',

      'rgba(139,92,246,0.10)'

    )

  dischargeChart =
    createLineChart(

      'predictionChart',

      'River Discharge',

      '#06B6D4',

      'rgba(6,182,212,0.10)'

    )

  inundationChart =
    createBarChart(

      'inundationChart',

      'Flooded Area',

      'rgba(239,68,68,0.72)'

    )

}

/* =====================================
   ENABLE CHART
===================================== */

export function enableCharts() {

  monitoringEnabled = true

  const activeContent =
    document.getElementById(
      'activeMonitoringPanel'
    )

  const inactiveContent =
    document.getElementById(
      'inactiveMonitoringPanel'
    )

  if (activeContent) {

    activeContent.style.display =
      'block'

  }

  if (inactiveContent) {

    inactiveContent.style.display =
      'none'

  }

}

/* =====================================
   DISABLE CHART
===================================== */

export function disableCharts(
  stationName =
    'Inactive Station'
) {

  monitoringEnabled = false

  const activeContent =
    document.getElementById(
      'activeMonitoringPanel'
    )

  const inactiveContent =
    document.getElementById(
      'inactiveMonitoringPanel'
    )

  const inactiveTitle =
    document.getElementById(
      'inactiveStationTitle'
    )

  if (activeContent) {

    activeContent.style.display =
      'none'

  }

  if (inactiveContent) {

    inactiveContent.style.display =
      'flex'

  }

  if (inactiveTitle) {

    inactiveTitle.innerText =
      stationName

  }

}

/* =====================================
   FUTURE LABELS
===================================== */

function generateFutureLabels() {

  const labels = []

  const now =
    new Date()

  for (let i = 1; i <= 8; i++) {

    const future =
      new Date(

        now.getTime() +
        i * 15 * 60000

      )

    labels.push(

      future.toLocaleTimeString(
        [],
        {

          hour: '2-digit',

          minute: '2-digit'

        }

      )

    )

  }

  return labels

}

/* =====================================
   UPDATE SINGLE CHART
===================================== */

function updateSingleChart(
  chart,
  label,
  value
) {

  if (!chart)
    return

  chart.data.labels.push(
    label
  )

  chart.data.datasets[0]
    .data.push(value)

  if (
    chart.data.labels.length >
    MAX_POINTS
  ) {

    chart.data.labels.shift()

    chart.data.datasets[0]
      .data.shift()

  }

  chart.update()

}

/* =====================================
   UPDATE FORECAST
===================================== */

function updateForecastChart(
  chart,
  labels,
  values
) {

  if (!chart)
    return

  chart.data.labels =
    labels

  chart.data.datasets[0]
    .data = values

  chart.update()

}

/* =====================================
   GENERATE FORECAST
===================================== */

function generateForecastSeries(
  baseValue,
  variance = 0.05
) {

  const values = []

  for (let i = 1; i <= 8; i++) {

    const modifier =

      1 +
      (
        (Math.random() * variance) -
        (variance / 2)
      )

    values.push(

      Number(
        (
          baseValue * modifier
        ).toFixed(2)
      )

    )

  }

  return values

}

/* =====================================
   UPDATE ALL CHARTS
===================================== */

export function updateCharts(
  prediction
) {

  if (!monitoringEnabled)
    return

  const currentTime =
    new Date()
      .toLocaleTimeString(
        [],
        {

          hour: '2-digit',

          minute: '2-digit'

        }
      )

  const futureLabels =
    generateFutureLabels()

  /* =================================
     WATER LEVEL
  ================================= */

  updateSingleChart(

    waterChart,

    currentTime,

    prediction.current_water_level

  )

  /* =================================
     WATER FORECAST
  ================================= */

  const waterForecastValues =

    generateForecastSeries(

      prediction.predicted_water_level_2h,

      0.04

    )

  updateForecastChart(

    waterForecastChart,

    futureLabels,

    waterForecastValues

  )

  /* =================================
     DISCHARGE
  ================================= */

  const dischargeValues =

    generateForecastSeries(

      prediction.predicted_discharge_2h,

      0.08

    )

  updateForecastChart(

    dischargeChart,

    futureLabels,

    dischargeValues

  )

  /* =================================
     INUNDATION
  ================================= */

  const inundationValues =

    generateForecastSeries(

      prediction.predicted_inundation,

      0.10

    )

  updateForecastChart(

    inundationChart,

    futureLabels,

    inundationValues

  )

}