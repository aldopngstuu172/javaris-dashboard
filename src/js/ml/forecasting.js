export function forecastWaterLevel(
  current,
  rainfall
) {

  const forecast =
    current + rainfall * 0.02

  return Number(
    forecast.toFixed(2)
  )
}
