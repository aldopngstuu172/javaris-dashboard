export function generateRiskScore(
  rainfall,
  waterLevel
) {

  const score =
    (
      rainfall * 0.04 +
      waterLevel * 0.12
    ) / 2

  return Number(
    Math.min(score, 1)
      .toFixed(2)
  )
}
