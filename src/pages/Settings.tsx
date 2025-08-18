import React, { useState, useEffect } from 'react'

export default function Settings() {
	const [defaultCity, setDefaultCity] = useState<string>(
		() => localStorage.getItem('defaultCity') ?? ''
	)
	const [lang, setLang] = useState<string>(
		() => localStorage.getItem('lang') ?? 'en'
	)

	useEffect(() => {
		localStorage.setItem('defaultCity', defaultCity)
	}, [defaultCity])

	useEffect(() => {
		localStorage.setItem('lang', lang)
	}, [lang])

	return (
		<div className='max-w-md'>
			<h2 className='text-lg font-bold'>Settings</h2>
			<div className='mt-4'>
				<label className='block text-sm'>Default city</label>
				<input
					value={defaultCity}
					onChange={e => setDefaultCity(e.target.value)}
					className='border px-2 py-1 rounded w-full'
				/>
			</div>
			<div className='mt-4'>
				<label className='block text-sm'>Language</label>
				<select
					value={lang}
					onChange={e => setLang(e.target.value)}
					className='border px-2 py-1 rounded w-full'
				>
					<option value='en'>English</option>
					<option value='ru'>Русский</option>
				</select>
			</div>
		</div>
	)
}
