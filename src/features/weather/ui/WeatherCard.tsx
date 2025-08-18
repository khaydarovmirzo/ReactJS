import React from 'react'
import { motion } from 'framer-motion'
import type { CurrentWeatherDTO } from '../types'

export const WeatherCard: React.FC<{ weather: CurrentWeatherDTO }> = ({
	weather,
}) => {
	if (!weather) return null

	const icon = weather.weather?.[0]?.icon

	return (
		<motion.div
			initial={{ opacity: 0, y: 10 }}
			animate={{ opacity: 1, y: 0 }}
			className='p-6 rounded-lg shadow-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 max-w-md w-full'
		>
			{/* Top Section */}
			<div className='flex items-center justify-between'>
				<div>
					<h2 className='text-2xl font-bold'>
						{weather.name} {weather.sys?.country && `, ${weather.sys.country}`}
					</h2>
					<p className='text-sm text-gray-700 dark:text-gray-300 capitalize'>
						{weather.weather?.[0]?.description}
					</p>
				</div>

				<div className='flex flex-col items-end'>
					<div className='text-5xl font-bold leading-tight'>
						{Math.round(weather.main.temp)}°C
					</div>
					<div className='text-sm text-gray-700 dark:text-gray-300'>
						Feels like {Math.round(weather.main.feels_like)}°C
					</div>
				</div>
			</div>

			{/* Bottom Info */}
			<div className='mt-4 flex gap-6 text-sm text-gray-800 dark:text-gray-200'>
				<div>💧 Humidity: {weather.main.humidity}%</div>
				<div>💨 Wind: {weather.wind.speed} m/s</div>
			</div>
		</motion.div>
	)
}
