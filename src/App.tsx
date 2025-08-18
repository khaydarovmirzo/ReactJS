import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Forecast from './pages/Forecast'
import Settings from './pages/Settings'
import { ThemeToggle } from './shared/ui/Toggle'

export default function App() {
	return (
		<BrowserRouter>
			<div className='min-h-screen p-6'>
				<header className='flex items-center justify-between mb-6'>
					<h1 className='text-2xl font-bold' style={{ color: '#0EA5E9' }}>
						Weather Forecast
					</h1>
					<nav className='flex items-center gap-4'>
						<Link to='/' className='hover:underline'>
							Home
						</Link>
						<Link to='/forecast' className='hover:underline'>
							Forecast
						</Link>
						<Link to='/settings' className='hover:underline'>
							Settings
						</Link>
						<ThemeToggle />
					</nav>
				</header>

				<main>
					<Routes>
						<Route path='/' element={<Home />} />
						<Route path='/forecast' element={<Forecast />} />
						<Route path='/settings' element={<Settings />} />
					</Routes>
				</main>
			</div>
		</BrowserRouter>
	)
}
