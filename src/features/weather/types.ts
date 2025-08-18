export interface CurrentWeatherDTO {
  name: string
  dt: number
  weather: { id: number; main: string; description: string; icon: string }[]
  main: { temp: number; feels_like: number; humidity: number; pressure: number }
  wind: { speed: number }
  sys?: { country: string }
}

export interface ForecastDTO {
  list: {
    dt: number
    main: { temp: number; humidity: number }
    weather: { id: number; main: string; description: string; icon: string }[]
    dt_txt: string
  }[]
}
