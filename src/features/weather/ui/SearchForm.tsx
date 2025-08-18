import React, { useState } from 'react'
import { Button } from '@/shared/ui/Button'

export const SearchForm: React.FC<{
	onSearch: (city: string) => void
	isLoading?: boolean
}> = ({ onSearch, isLoading }) => {
	const [q, setQ] = useState('')

	const submit = (e?: React.FormEvent) => {
		e?.preventDefault()
		if (!q.trim()) return
		onSearch(q.trim())
		setQ('')
	}

	return (
		<form onSubmit={submit} className='flex gap-2'>
			<input
				aria-label='Search city'
				value={q}
				onChange={e => setQ(e.target.value)}
				className='px-3 py-2 border rounded w-64'
				placeholder='Enter city name (e.g. London)'
			/>
			<Button type='button' onClick={() => submit()}>
				{isLoading ? 'Loading...' : 'Search'}
			</Button>
			<Button
				type='button'
				onClick={() => {
					if (navigator.geolocation) {
						navigator.geolocation.getCurrentPosition(async pos => {
							const { latitude, longitude } = pos.coords
							// Call reverse geocoding via OpenWeatherMap (lat/lon -> city name) or use API directly
							onSearch(`${latitude},${longitude}`)
						})
					}
				}}
			>
				Use my location
			</Button>
		</form>
	)
}
