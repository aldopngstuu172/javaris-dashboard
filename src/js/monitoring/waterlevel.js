export function classifyWaterLevel(level) {

  if (level <= 3.8) {
    return 'AMAN'
  }

  if (level <= 4.5) {
    return 'WASPADA'
  }

  return 'BAHAYA'
}
