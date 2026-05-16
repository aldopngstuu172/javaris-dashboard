export function classifyRainfall(value) {

  if (value <= 5) {
    return 'Light Rain'
  }

  if (value <= 10) {
    return 'Moderate Rain'
  }

  if (value <= 20) {
    return 'Heavy Rain'
  }

  return 'Extreme Rain'
}
