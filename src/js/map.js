import {

  enableCharts,
  disableCharts

}

from './charts.js'

import L from 'leaflet'

import {

  subbasinStyle,
  streamStyle,
  activeStationStyle,
  inactiveStationStyle

}

from './layers.js'

let map

let activeStation

let inactiveStations = []

let activeStationSelected =
  true

/* =====================================
   INITIALIZE MAP
===================================== */
export function refreshMap() {

  if (!map)
    return

  setTimeout(() => {

    map.invalidateSize()

  }, 300)

}

export async function initializeMap() {

  /* =================================
     MAP
  ================================= */

  map = L.map('map', {

    zoomControl: false

  }).setView(

    [-6.1617, 106.92],

    12

  )

  /* =================================
     ZOOM CONTROL
  ================================= */

  L.control.zoom({

    position: 'topright'

  }).addTo(map)

  /* =================================
     BASEMAP
  ================================= */

  L.tileLayer(

    'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',

    {

      attribution:
        '&copy; OpenStreetMap & CARTO',

      subdomains: 'abcd',

      maxZoom: 20

    }

  ).addTo(map)

  /* =================================
     SUBBASIN
  ================================= */

  try {

    const subbasinResponse =
      await fetch(
        '/gis/subbasin.geojson'
      )

    const subbasin =
      await subbasinResponse.json()

    const subbasinLayer =
      L.geoJSON(

        subbasin,

        {
         
          style: {

            ...subbasinStyle,

            className:
              'subbasin-layer'

          },

          onEachFeature:
            (
              feature,
              layer
            ) => {

              layer.bindPopup(

                `
                <div class="station-popup">

                  <h3>
                    DAS Cilincing
                  </h3>

                  <p>
                    Layer batas sub-watershed
                  </p>

                </div>
                `

              )

            }

        }

      ).addTo(map)

    map.fitBounds(

      subbasinLayer.getBounds(),

      {

        padding: [40, 40]

      }

    )

  }

  catch (error) {

    console.error(

      'Subbasin Error:',

      error

    )

  }

    /* =================================
    STREAM
    ================================= */

    try {

    const streamResponse =
        await fetch(
        '/gis/stream.geojson'
        )

    const stream =
        await streamResponse.json()

    const streamLayer =
        L.geoJSON(

        stream,

        {

            style: {

            ...streamStyle,

            className:
                'stream-layer'

            },

            onEachFeature:
            (
                feature,
                layer
            ) => {

                layer.bindPopup(

                `
                <div class="station-popup">

                    <h3>
                    ${feature.properties.Name}
                    </h3>

                    <p>
                    Sistem aliran DAS Cilincing
                    </p>

                </div>
                `

                )

            }

        }

        ).addTo(map)

    console.log(
        'STREAM BOUNDS:',
        streamLayer.getBounds()
    )

    }

    catch (error) {

    console.error(

        'Stream Error:',

        error

    )

    }

  /* =================================
     ACTIVE STATION
  ================================= */

  activeStation =
    L.circleMarker(

      [-6.1617, 106.92],

      activeStationStyle

    ).addTo(map)

  activeStation.bindPopup(

    `
    <div class="station-popup">

      <h3>
        AWLR CILINCING 01
      </h3>

      <p>
        Status:
        ACTIVE
      </p>

      <p>
        Sensor:
        ONLINE
      </p>

    </div>
    `

  )
  activeStation.on(

    'click',

    () => {

        activeStationSelected =
        true

        showActiveStationPanel()

        enableCharts()

    }

  )

  /* =================================
     INACTIVE STATIONS
  ================================= */

  const maintenanceStations = [

    {

      coordinate:
        [-6.198, 106.9297],

      name:
        'AWLR CILINCING 02'

    },

    {

      coordinate:
        [-6.180, 106.8788],

      name:
        'AWLR CILINCING 03'

    },

    {

      coordinate:
        [-6.205, 106.8965],

      name:
        'AWLR CILINCING 04'

    }

  ]

  maintenanceStations.forEach(

    station => {

      const marker =
        L.circleMarker(

          station.coordinate,

          inactiveStationStyle

        ).addTo(map)

      marker.bindPopup(

        `
        <div class="station-popup">

          <h3>
            ${station.name}
          </h3>

          <p>
            Status:
            UNDER MAINTENANCE
          </p>

          <p>
            Telemetry:
            OFFLINE
          </p>

        </div>
        `

      )

      marker.on(

        'click',

        () => {

            activeStationSelected =
            false

            showInactiveStationPanel(
            station.name
            )

            disableCharts(
            station.name
            )

        }

      )

      inactiveStations.push(
        marker
      )

    }

  )

}

/* =====================================
   ACTIVE PANEL
===================================== */

function showActiveStationPanel() {

  const activePanel =
    document.getElementById(
      'activeMonitoringPanel'
    )

  const inactivePanel =
    document.getElementById(
      'inactiveMonitoringPanel'
    )

  if (activePanel) {

    activePanel.style.display =
      'block'

  }

  if (inactivePanel) {

    inactivePanel.style.display =
      'none'

  }

}

/* =====================================
   INACTIVE PANEL
===================================== */

function showInactiveStationPanel(
  stationName
) {

  const activePanel =
    document.getElementById(
      'activeMonitoringContent'
    )

  const inactivePanel =
    document.getElementById(
      'inactiveMonitoringContent'
    )

  const inactiveTitle =
    document.getElementById(
      'inactiveStationTitle'
    )

  if (activePanel) {

    activePanel.style.display =
      'none'

  }

  if (inactivePanel) {

    inactivePanel.style.display =
      'block'

  }

  if (inactiveTitle) {

    inactiveTitle.innerText =
      stationName

  }

}

/* =====================================
   UPDATE POPUP
===================================== */

export function updateStationPopup(
  prediction
) {

  if (
    !activeStation ||
    !activeStationSelected
  ) {

    return

  }

  activeStation.bindPopup(

    `
    <div class="station-popup">

      <h3>
        AWLR CILINCING 01
      </h3>

      <p>
        Status:
        ACTIVE
      </p>

      <p>
        Water Level:
        ${Number(
          prediction.current_water_level
        ).toFixed(2)} m
      </p>

      <p>
        Rainfall:
        ${prediction.current_rainfall} mm/h
      </p>

      <p>
        Discharge:
        ${prediction.predicted_discharge_2h} m³/s
      </p>

      <p>
        Flood Risk:
        ${prediction.risk_status}
      </p>

    </div>
    `

  )

}