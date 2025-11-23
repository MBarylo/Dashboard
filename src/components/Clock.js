import React, { useState, useEffect } from 'react'

const Clock = () => {
  const [date, setDate] = useState('00:00')

  useEffect(() => {
    const updateTime = () => {
      setDate(
        new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      )
    }

    const timer = setInterval(updateTime, 1000)

    return () => clearInterval(timer)
  }, [])

  return <div className="clock">{date}</div>
}

export default Clock
