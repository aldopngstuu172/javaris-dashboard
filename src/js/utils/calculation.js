export function calculateTrend(
  previous,
  current
) {

  return Number(
    (current - previous)
      .toFixed(2)
  )
}
