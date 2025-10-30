import { useMemo, useState } from 'react'
import axios from 'axios'

const weatherDescriptions = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Depositing rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  56: 'Light freezing drizzle',
  57: 'Dense freezing drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  66: 'Light freezing rain',
  67: 'Heavy freezing rain',
  71: 'Slight snow fall',
  73: 'Moderate snow fall',
  75: 'Heavy snow fall',
  77: 'Snow grains',
  80: 'Slight rain showers',
  81: 'Moderate rain showers',
  82: 'Violent rain showers',
  85: 'Slight snow showers',
  86: 'Heavy snow showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with slight hail',
  99: 'Thunderstorm with heavy hail',
}

const backgroundLibrary = {
  clear:
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80',
  clouds:
    'https://images.unsplash.com/photo-1523978591478-c753949ff840?auto=format&fit=crop&w=1600&q=80',
  rain:
    'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1600&q=80',
  snow:
    'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1600&q=80',
  fog:
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80',
  storm:
    'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1600&q=80',
}

const getBackgroundKey = (code) => {
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'snow'
  if ([95, 96, 99].includes(code)) return 'storm'
  if ([45, 48].includes(code)) return 'fog'
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return 'rain'
  if ([2, 3].includes(code)) return 'clouds'
  return 'clear'
}

const suggestionCities = ['London', 'Tokyo', 'Reykjavík', 'Cape Town']

const getWeatherEmoji = (code) => {
  if ([71, 73, 75, 77, 85, 86].includes(code)) return '❄️'
  if ([95, 96, 99].includes(code)) return '⛈️'
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return '🌧️'
  if ([2, 3].includes(code)) return '🌥️'
  if ([45, 48].includes(code)) return '🌫️'
  return '☀️'
}

const StatRow = ({ icon, label, value }) => (
  <div className="flex items-center justify-between border-b border-white/10 pb-3 text-sm text-slate-100/85 last:border-none last:pb-0">
    <div className="flex items-center gap-2 text-slate-300">
      <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-base text-aurora/80">
        {icon}
      </span>
      <span className="uppercase tracking-[0.35em] text-[0.55rem]">{label}</span>
    </div>
    <span className="font-semibold text-white">{value}</span>
  </div>
)

const ForecastRow = ({ entry }) => (
  <div className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3 text-sm text-slate-100/80">
    <div className="flex items-center gap-3">
      <span className="text-xl">
        {getWeatherEmoji(entry.code)}
      </span>
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-300/80">{entry.label}</p>
        <p className="font-semibold text-white">{entry.status}</p>
      </div>
    </div>
    <span className="text-lg font-semibold text-white">
      {Math.round(entry.temperature)}°
    </span>
  </div>
)

const SearchBar = ({ onSearch, loading }) => {
  const [city, setCity] = useState('')

  return (
    <div className="space-y-4">
      <form
        onSubmit={(event) => {
          event.preventDefault()
          onSearch(city)
        }}
        className="flex items-center justify-between border-b border-white/20 pb-3"
      >
        <input
          type="text"
          value={city}
          onChange={(event) => setCity(event.target.value)}
          placeholder="Search location..."
          className="flex-1 bg-transparent text-base text-slate-100 outline-none placeholder:text-slate-400"
        />
        <button
          type="submit"
          disabled={loading}
          className="ml-3 grid h-9 w-9 place-items-center rounded-full bg-aurora/80 text-night transition hover:bg-aurora disabled:opacity-60"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
            <path
              d="M11 20a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path d="m20 20-2.5-2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </form>
      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
        <span className="uppercase tracking-[0.3em] text-slate-500">Try</span>
        {suggestionCities.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => {
              setCity(name)
              onSearch(name)
            }}
            className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-semibold text-aurora transition hover:border-aurora/60 hover:text-white"
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  )
}

const WeatherCard = ({ payload }) => {
  const description = useMemo(
    () => weatherDescriptions[payload.current.weathercode] || 'Unknown conditions',
    [payload.current.weathercode],
  )

  const backgroundKey = getBackgroundKey(payload.current.weathercode)
  const heroImage = backgroundLibrary[backgroundKey]

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
      <section
        className="relative min-h-[26rem] overflow-hidden rounded-[2.5rem]"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-night/70 via-night/55 to-night/30" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.25),transparent_60%)] mix-blend-screen" />
        <div className="relative flex h-full flex-col justify-between p-8 text-slate-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-lg font-semibold">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/15 text-aurora">W</span>
              <span>Weather Now</span>
            </div>
            <span className="rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.4em] text-slate-200/70">
              Live
            </span>
          </div>
          <div className="space-y-4">
            <div className="text-6xl font-black text-white sm:text-7xl">
              {Math.round(payload.current.temperature)}°
            </div>
            <div className="space-y-1 text-white">
              <p className="text-2xl font-semibold">
                {[payload.location.name, payload.location.country_code].filter(Boolean).join(', ')}
              </p>
              <p className="flex items-center gap-2 text-sm text-slate-200/80">
                <span>{description}</span>
                <span className="text-lg">{getWeatherEmoji(payload.current.weathercode)}</span>
              </p>
            </div>
            <p className="text-xs uppercase tracking-[0.4em] text-slate-200/80">
              {new Date(payload.current.time).toLocaleString(undefined, {
                weekday: 'long',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
          </div>
        </div>
      </section>
      <section className="glass-panel flex flex-col gap-8 rounded-[2.5rem] border-white/15 bg-white/10 p-8 text-slate-100">
        <SearchBar onSearch={payload.onSearch} loading={payload.loading} />
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-300/80">
            Weather details
          </p>
          <h2 className="text-xl font-semibold uppercase tracking-[0.2em] text-white">
            {description}
          </h2>
          <div className="space-y-3">
            <StatRow icon="🌡️" label="Temp max" value={`${Math.round(payload.daily.max)}°`} />
            <StatRow icon="❄️" label="Temp min" value={`${Math.round(payload.daily.min)}°`} />
            <StatRow icon="💧" label="Humidity" value={`${Math.round(payload.metrics.humidity)}%`} />
            <StatRow icon="☁️" label="Cloudy" value={`${Math.round(payload.metrics.cloudCover)}%`} />
            <StatRow icon="🌀" label="Wind" value={`${Math.round(payload.current.windspeed)} ${payload.units.windspeed}`} />
          </div>
        </div>
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-300/80">
            Today’s forecast
          </p>
          <div className="space-y-2">
            {payload.forecast.map((entry) => (
              <ForecastRow key={entry.time} entry={entry} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

const App = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)

  const handleSearch = async (query) => {
    const trimmed = query.trim()
    if (!trimmed) {
      setError('Please enter a location to continue.')
      setResult(null)
      return
    }

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const geoResponse = await axios.get('https://geocoding-api.open-meteo.com/v1/search', {
        params: {
          name: trimmed,
          count: 1,
        },
      })

      if (!geoResponse.data.results || geoResponse.data.results.length === 0) {
        setError('City not found. Try another search.')
        return
      }

      const location = geoResponse.data.results[0]

      const weatherResponse = await axios.get('https://api.open-meteo.com/v1/forecast', {
        params: {
          latitude: location.latitude,
          longitude: location.longitude,
          current_weather: true,
          timezone: location.timezone || 'auto',
          hourly: 'temperature_2m,weathercode,relativehumidity_2m,cloudcover',
          daily: 'temperature_2m_max,temperature_2m_min',
          forecast_days: 1,
        },
      })

      if (!weatherResponse.data.current_weather) {
        setError('No current weather data available.')
        return
      }

      const { current_weather, current_weather_units, hourly, daily } = weatherResponse.data

      const currentTime = current_weather.time
      const currentIndex = hourly.time.findIndex((time) => time === currentTime)
      const humidity = currentIndex >= 0 ? hourly.relativehumidity_2m[currentIndex] : hourly.relativehumidity_2m[0]
      const cloudCover = currentIndex >= 0 ? hourly.cloudcover[currentIndex] : hourly.cloudcover[0]

      const forecastEntries = []
      const startIdx = currentIndex >= 0 ? currentIndex + 1 : 1
      for (let i = startIdx; i < hourly.time.length && forecastEntries.length < 4; i += 2) {
        forecastEntries.push({
          time: hourly.time[i],
          temperature: hourly.temperature_2m[i],
          code: hourly.weathercode[i],
          status: weatherDescriptions[hourly.weathercode[i]] || 'Forecast',
          label: new Date(hourly.time[i]).toLocaleTimeString(undefined, {
            hour: '2-digit',
            minute: '2-digit',
          }),
        })
      }

      setResult({
        location,
        current: current_weather,
        units: {
          temperature: current_weather_units.temperature,
          windspeed: current_weather_units.windspeed,
        },
        metrics: {
          humidity,
          cloudCover,
        },
        daily: {
          max: daily.temperature_2m_max[0],
          min: daily.temperature_2m_min[0],
        },
        forecast: forecastEntries,
      })
    } catch (requestError) {
      setError(requestError.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-night text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-starfield" />
      <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-10 px-5 py-16 sm:px-8 lg:px-12">
        <header className="space-y-6 text-center">
          <span className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.4em] text-slate-200/80">
            Weather Now
          </span>
          <div className="space-y-3">
            <h1 className="text-4xl font-black text-white sm:text-5xl md:text-6xl">
              Discover the sky before you step outside
            </h1>
            <p className="mx-auto max-w-2xl text-base text-slate-200/80 md:text-lg">
              Enter any destination to reveal live conditions, daily highs and lows, and a snapshot of the hours ahead.
            </p>
          </div>
        </header>
        {loading ? (
          <div className="glass-panel mx-auto w-full max-w-xl border-white/15 bg-white/10 p-6 text-center text-slate-200/80">
            <div className="mx-auto h-12 w-12 animate-spin rounded-full border-2 border-aurora border-t-transparent" />
            <p className="mt-3 text-xs uppercase tracking-[0.35em]">Fetching weather data…</p>
          </div>
        ) : null}
        {error && !loading ? (
          <div className="glass-panel mx-auto w-full max-w-xl border-red-500/40 bg-red-500/15 p-4 text-center text-red-100">
            {error}
          </div>
        ) : null}
        {result && !loading ? (
          <WeatherCard payload={{
            ...result,
            onSearch: handleSearch,
            loading,
          }} />
        ) : null}
        {!result && !loading ? (
          <div className="glass-panel mx-auto w-full max-w-3xl border-white/15 bg-white/10 p-8">
            <div className="space-y-6">
              <SearchBar onSearch={handleSearch} loading={loading} />
              {!error ? (
                <p className="text-center text-sm text-slate-200/85 md:text-base">
                  Search for a city to see a cinematic weather dashboard inspired by premium travel apps.
                </p>
              ) : null}
            </div>
          </div>
        ) : null}
        <footer className="mt-auto flex justify-center border-t border-white/10 pt-6 text-xs uppercase tracking-[0.35em] text-slate-500">
          Data · Open-Meteo
        </footer>
      </main>
    </div>
  )
}

export default App
