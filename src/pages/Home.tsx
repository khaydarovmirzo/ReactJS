import { useWeather } from '@/features/weather/api/useWeather'
import { SearchForm } from '@/features/weather/ui/SearchForm'
import { WeatherCard } from '@/features/weather/ui/WeatherCard'
import { ForecastList } from '@/features/weather/ui/ForecastList'

export default function HomePage() {
	const {
		data,
		forecast,
		isLoading,
		error,
		fetchWeather,
		forecastType,
		setForecastType,
	} = useWeather()

	return (
		<main className='p-4 flex flex-col items-center'>
			<h1 className='text-3xl font-bold mb-4'>Weather Forecast App</h1>

			<SearchForm onSearch={fetchWeather} isLoading={isLoading} />

			<div className='my-4 flex gap-2'>
				<button
					className={`px-4 py-2 rounded ${
						forecastType === '5' ? 'bg-blue-500 text-white' : 'bg-gray-200'
					}`}
					onClick={() => setForecastType('5')}
				>
					5-Day Forecast
				</button>
				<button
					className={`px-4 py-2 rounded ${
						forecastType === '7' ? 'bg-blue-500 text-white' : 'bg-gray-200'
					}`}
					onClick={() => setForecastType('7')}
				>
					7-Day Forecast
				</button>
			</div>

			{error && <p className='text-red-500 mt-4'>{String(error)}</p>}

			{data && <WeatherCard weather={data} />}

			{forecast && <ForecastList forecast={forecast} />}
		</main>
	)
}
