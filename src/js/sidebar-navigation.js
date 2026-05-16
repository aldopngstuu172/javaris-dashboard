import { refreshMap }
from './map.js'

/* =====================================
   ELEMENT
===================================== */

const navButtons =
  document.querySelectorAll(
    '.nav-button'
  )

const pages =
  document.querySelectorAll(
    '.main-page'
  )

const monitoringPanel =
  document.getElementById(
    'monitoringSection'
  )

const mapLegend =
  document.querySelector(
    '.map-legend'
  )

/* =====================================
   NAVIGATION
===================================== */

navButtons.forEach(button => {

  button.addEventListener(

    'click',

    () => {

      /* =============================
         REMOVE ACTIVE
      ============================= */

      navButtons.forEach(nav => {

        nav.classList.remove(
          'active'
        )

      })

      pages.forEach(page => {

        page.classList.remove(
          'active-page'
        )

      })

      if (monitoringPanel) {

        monitoringPanel.classList.remove(
          'active-page'
        )

      }

      /* =============================
         ACTIVE BUTTON
      ============================= */

      button.classList.add(
        'active'
      )

      const sectionId =
        button.dataset.section

      /* =============================
         MONITORING
      ============================= */

      if (
        sectionId ===
        'monitoringSection'
      ) {

        if (monitoringPanel) {

          monitoringPanel.classList.add(
            'active-page'
          )

        }

        document.body.classList.remove(
          'home-mode'
        )

        document.body.classList.add(
          'monitoring-mode'
        )

        if (mapLegend) {

          mapLegend.style.display =
            'block'

        }

        refreshMap()

      }

      /* =============================
         OTHER PAGE
      ============================= */

      else {

        const targetPage =
          document.getElementById(
            sectionId
          )

        if (targetPage) {

          targetPage.classList.add(
            'active-page'
          )

        }

        document.body.classList.remove(
          'monitoring-mode'
        )

        document.body.classList.add(
          'home-mode'
        )

        if (mapLegend) {

          mapLegend.style.display =
            'none'

        }

      }

      window.scrollTo({

        top: 0,

        behavior: 'smooth'

      })

    }

  )

})

/* =====================================
   INITIAL STATE
===================================== */

document.body.classList.add(
  'home-mode'
)

if (mapLegend) {

  mapLegend.style.display =
    'none'

}