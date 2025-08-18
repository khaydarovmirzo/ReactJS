import React, { useEffect, useState } from 'react'
import { writeLocal, readLocal } from '../lib/storage'

export const ThemeToggle = () => {
	const [theme, setTheme] = useState<'light' | 'dark'>(
		() => readLocal('theme')?.mode ?? 'light'
	)

	useEffect(() => {
		document.documentElement.setAttribute(
			'data-theme',
			theme === 'dark' ? 'dark' : 'light'
		)
		writeLocal('theme', { mode: theme })
	}, [theme])

	return (
		<button
			className='px-2 py-1 border rounded'
			onClick={() => setTheme(t => (t === 'dark' ? 'light' : 'dark'))}
		>
			{theme === 'dark' ? '🌙' : '☀️'}
		</button>
	)
}
