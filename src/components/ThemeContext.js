import { createContext, useState, useEffect } from 'react'

export const ThemeContext = createContext({ theme: 'light', setter: () => {} })

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    const saved = localStorage.getItem('theme')
    if (saved) setTheme(saved)
  }, [])

  useEffect(() => {
    document.body.className = theme

    localStorage.setItem('theme', theme)
  }, [theme])

  const setter = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  return (
    <ThemeContext.Provider value={{ theme, setter }}>
      {children}
    </ThemeContext.Provider>
  )
}
