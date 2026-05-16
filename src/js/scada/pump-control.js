export async function activatePump() {

  try {

    await fetch(
      'http://192.168.1.10/pump/on'
    )

    console.log(
      'Pump Activated'
    )

  }

  catch (error) {

    console.error(
      'Pump Control Error:',
      error
    )
  }
}
