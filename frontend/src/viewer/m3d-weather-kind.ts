// Maison 3D: what our weather outside draws for a Home Assistant weather condition (no three.js here: the
// dashboard bundle uses it too).

export type WeatherKind = "clear" | "cloudy" | "rain" | "pouring" | "snow" | "sleet" | "hail" | "fog" | "storm";

/** Home Assistant's weather conditions (Météo-France, Met.no …) to what we draw. */
export function weatherKind(condition: string | undefined): WeatherKind {
  switch (condition) {
    case "rainy":
      return "rain";
    case "pouring":
      return "pouring";
    case "snowy":
      return "snow";
    case "snowy-rainy":
      return "sleet";
    case "hail":
      return "hail";
    case "fog":
      return "fog";
    case "lightning":
    case "lightning-rainy":
      return "storm";
    case "cloudy":
    case "partlycloudy":
    case "windy":
    case "windy-variant":
      return "cloudy";
    default:
      return "clear";
  }
}

