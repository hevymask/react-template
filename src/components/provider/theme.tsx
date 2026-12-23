import { useDarkMode } from 'usehooks-ts'
import { useEffect } from 'react'

export function ThemeProvider() {
	const { isDarkMode } = useDarkMode()

	useEffect(() => {
		document.body.classList.toggle('dark', isDarkMode)
	}, [isDarkMode])

  return null
}
