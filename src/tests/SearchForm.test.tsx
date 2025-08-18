import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { SearchForm } from '../features/weather/ui/SearchForm'

describe('SearchForm', () => {
	it('calls onSearch when pressing search', () => {
		const onSearch = vi.fn()
		render(<SearchForm onSearch={onSearch} />)
		const input = screen.getByPlaceholderText('Enter city name (e.g. London)')
		fireEvent.change(input, { target: { value: 'Paris' } })
		const btn = screen.getByText('Search')
		fireEvent.click(btn)
		expect(onSearch).toHaveBeenCalledWith('Paris')
	})
})
