/* =====================================
   STATION STATUS
===================================== */

export function updateStationStatus(
  prediction
) {

  const telemetryMode =
    document.getElementById(
      'telemetryMode'
    )

  const pumpStatus =
    document.getElementById(
      'pumpStatus'
    )

  if (telemetryMode) {

    telemetryMode.innerText =

      prediction.data_source

  }

  if (pumpStatus) {

    if (

      prediction.pump_status === '1' ||

      prediction.pump_status === 'ON' ||

      prediction.pump_status === 'ACTIVE'

    ) {

      pumpStatus.innerText =
        'ACTIVE'

    }

    else {

      pumpStatus.innerText =
        'OFF'

    }

  }

}