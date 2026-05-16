const CHANNEL_ID =
  '3383544'

const READ_API_KEY =
  'FQW6ZU9T6BE0A3S0'

/* =====================================
   SYNTHETIC RAINFALL GENERATOR
===================================== */

function generateRainfall() {

  const random =
    Math.random()

  // 65% tidak hujan
  if (random < 0.65)
    return 0

  // 20% hujan ringan
  if (random < 0.85)
    return (
      2 + Math.random() * 8
    ).toFixed(1)

  // 10% hujan sedang
  if (random < 0.95)
    return (
      10 + Math.random() * 10
    ).toFixed(1)

  // 5% hujan ekstrem
  return (
    20 + Math.random() * 20
  ).toFixed(1)

}

/* =====================================
   THINGSPEAK FETCH
===================================== */

export async function getSensorData() {

  try {

    const response =
      await fetch(

        `https://api.thingspeak.com/channels/${CHANNEL_ID}/feeds.json?api_key=${READ_API_KEY}&results=1`

      )

    const data =
      await response.json()

    const latest =
      data.feeds[0]

    /* =========================
       FIELD 2 = WATER LEVEL
    ========================= */

    const waterLevel =
      Number(latest.field2)

    /* =========================
       SYNTHETIC RAINFALL
    ========================= */

    const rainfall =
      Number(
        generateRainfall(
          waterLevel
        )
      )

    /* =========================
       WATER LEVEL TREND
    ========================= */

    const trend =
      (
        Math.random() * 0.08
      ).toFixed(2)

    return {

      rainfall,

      water_level:
        waterLevel,

      trend:
        Number(trend),

      tide:
        1.8

    }

  }

  catch (error) {

    console.error(
      'ThingSpeak Error:',
      error
    )

    return {

      rainfall: 18,

      water_level: 4.4,

      trend: 0.03,

      tide: 1.8

    }

  }

}