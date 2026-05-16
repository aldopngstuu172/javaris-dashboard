export function loadSimulationVideo(
  elementId,
  videoPath
) {

  const player =
    document.getElementById(
      elementId
    )

  player.src = videoPath
}
