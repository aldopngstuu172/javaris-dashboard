import {

  initializeMap,
  updateStationPopup

}

from './map.js'

import {

  initializeCharts,
  updateCharts

}

from './charts.js'

import {

  updateStationStatus

}

from './stations.js'

import {

  getPrediction

}

from './api/ml-api.js'

import './sidebar-navigation.js'

/* =====================================
   INITIALIZE SYSTEM
===================================== */

window.addEventListener(

  'DOMContentLoaded',

  async () => {

    await initializeMap()

    initializeCharts()

    await updateDashboard()

    setInterval(

      updateDashboard,

      15000

    )

  }

)

/* =====================================
   DASHBOARD UPDATE
===================================== */

async function updateDashboard() {

  try {

    const prediction =
      await getPrediction()

    /* =========================
       METRIC VALUE
    ========================= */

    updateElement(

      'rainfallValue',
      '0 mm/h'

    )

    updateElement(

      'waterLevelValue',

      Number(
        prediction.current_water_level
      ).toFixed(2) + ' m'

    )

    updateElement(

      'futureWaterLevelValue',

      Number(
        prediction.predicted_water_level_2h
      ).toFixed(2) + ' m'

    )

    /* =========================
       STATUS
    ========================= */

    updateElement(

      'riskStatus',

      prediction.risk_status

    )

    updateElement(

      'confidenceValue',

      prediction.confidence + '%'

    )

    updateElement(

      'riskScore',

      prediction.risk_score

    )

    updateElement(

      'inundationValue',

      prediction.predicted_inundation +
      ' km²'

    )

    const pumpElement =
      document.getElementById(
        'pumpStatus'
      )

    if (pumpElement) {

      pumpElement.innerText =
        prediction.pump_status

      if (
        prediction.pump_status ===
        'ON'
      ) {

        pumpElement.style.color =
          '#10B981'

      }

      else {

        pumpElement.style.color =
          '#EF4444'

      }

    }

    /* =========================
       TELEMETRY
    ========================= */

    updateElement(

      'telemetrySource',

      prediction.data_source ||
      'REALTIME'

    )

    /* =========================
       METRIC STATUS
    ========================= */

    updateElement(

      'rainfallStatus',

      getRainfallStatus(
        prediction.current_rainfall
      )

    )

    updateElement(

      'waterStatus',

      getWaterLevelStatus(
        prediction.current_water_level
      )

    )

    /* =========================
       AI INSIGHT
    ========================= */

    updateElement(

      'aiHeadline',

      `Potensi banjir ${prediction.risk_status}
       dalam ${prediction.forecast_horizon}`

    )

    updateElement(

      'aiDescription',

      `Prediksi debit sungai mencapai ${prediction.predicted_discharge_2h} m³/s
       dengan potensi rendaman ${prediction.predicted_inundation} km².`

    )

    /* =========================
       UPDATE SYSTEM
    ========================= */

    updateStationStatus(
      prediction
    )

    updateStationPopup(
      prediction
    )

    updateCharts(
      prediction
    )

  }

  catch (error) {

    console.error(

      'Dashboard Error:',

      error

    )

  }

}

/* =====================================
   SAFE ELEMENT UPDATE
===================================== */

function updateElement(
  id,
  value
) {

  const element =
    document.getElementById(
      id
    )

  if (element) {

    element.innerText =
      value

  }

}

/* =====================================
   RAIN STATUS
===================================== */

function getRainfallStatus(
  rainfall
) {

  if (rainfall >= 25)
    return 'Hujan Ekstrem'

  if (rainfall >= 15)
    return 'Hujan Lebat'

  if (rainfall >= 8)
    return 'Hujan Sedang'

  if (rainfall > 0)
    return 'Hujan Ringan'

  return 'Tidak Ada Hujan'

}

/* =====================================
   WATER STATUS
===================================== */

function getWaterLevelStatus(
  level
) {

  if (level >= 5.2)
    return 'Level Bencana'

  if (level >= 4.8)
    return 'Level Bahaya'

  if (level >= 4.2)
    return 'Level Siaga'

  return 'Level Normal'

}