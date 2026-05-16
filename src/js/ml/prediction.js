export function calculateFloodRisk(
  discharge,
  waterLevel
) {

  if (
    discharge >= 180 ||
    waterLevel >= 4.8
  ) {
    return 'BAHAYA'
  }

  if (
    discharge >= 120 ||
    waterLevel >= 4.2
  ) {
    return 'WASPADA'
  }

  return 'AMAN'
}
