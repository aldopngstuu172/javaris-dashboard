export function triggerAlarm(
  message
) {

  const alertContainer =
    document.getElementById(
      'alertContainer'
    )

  alertContainer.innerHTML = `

    <div class="alert-box">
      ${message}
    </div>

  `
}
