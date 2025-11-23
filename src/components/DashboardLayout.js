import React, { useContext } from 'react'
import Clock from './Clock'
import Greeting from './Greeting'
import Weather from './Weather'
import Quote from './Quote'
import Todo from './todo'
import { ThemeContext } from './ThemeContext'
import styles from './DashboardLayout.module.css'

const DashboardLayout = () => {
  const { theme, setter } = useContext(ThemeContext)

  return (
    <div className={`${styles.dashboard} ${theme}`}>
      <div className={styles.topSection}>
        <Greeting />
        <Clock />
        <button onClick={setter} className={styles.themeButton}>
          {theme === 'light' ? 'Dark' : 'Light'}
        </button>
      </div>

      <div className={styles.widgets}>
        <Weather />
        <Todo />
        <Quote />
      </div>
    </div>
  )
}

export default DashboardLayout
