import React from 'react'
import clsx from 'clsx'

export const Button: React.FC<
	React.ButtonHTMLAttributes<HTMLButtonElement>
> = ({ children, className, ...rest }) => (
	<button
		{...rest}
		className={clsx(
			'px-3 py-1 rounded-md bg-primary text-white hover:opacity-95',
			className
		)}
	>
		{children}
	</button>
)
