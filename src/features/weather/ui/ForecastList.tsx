import React from 'react'
import { ForecastDTO } from '../types'
import { motion } from 'framer-motion'
import { format } from 'date-fns'

export const ForecastList: React.FC<{ forecast?: ForecastDTO }> = ({
	forecast,
}) => {
	if (!forecast) return null

	// Show next 8 forecast entries (~24h)
	const items = forecast.list.slice(0, 8)

	return (
		<div className='mt-6 grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-4'>
			{items.map(it => {
				const icon = it.weather?.[0]?.icon
				return (
					<motion.div
						key={it.dt}
						initial={{ opacity: 0, y: 10 }}
						animate={{ opacity: 1, y: 0 }}
						className='p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md text-gray-900 dark:text-gray-100 flex flex-col items-center'
					>
						<div className='text-sm text-gray-700 dark:text-gray-300'>
							{format(new Date(it.dt * 1000), 'MMM dd, HH:mm')}
						</div>

						{/* Weather Icon */}
						{icon && (
							<img
								src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
								alt={it.weather[0].description}
								className='w-12 h-12 my-1'
							/>
						)}

						<div className='text-2xl font-bold'>
							{Math.round(it.main.temp)}°C
						</div>

						<div className='text-sm text-gray-700 dark:text-gray-300 capitalize text-center'>
							{it.weather[0].description}
						</div>
					</motion.div>
				)
			})}
		</div>
	)
}
