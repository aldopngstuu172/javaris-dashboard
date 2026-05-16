export function generateDecision(
  risk
) {

  if (risk === 'BAHAYA') {

    return {
      pump: 'ON',
      alarm: true,
      message:
        'Activate main drainage pump immediately.'
    }
  }

  if (risk === 'WASPADA') {

    return {
      pump: 'STANDBY',
      alarm: false,
      message:
        'Prepare pump operation.'
    }
  }

  return {
    pump: 'OFF',
    alarm: false,
    message:
      'System normal.'
  }
}
