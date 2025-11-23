import React from 'react'

const Greeting = () => {
  const hour = new Date().getHours()
  if (hour < 12) {
    return <h1>Good morning!</h1>
  } else if (hour < 18) {
    return <h1>Good day!</h1>
  } else {
    return <h1>Good evening!</h1>
  }
}

export default Greeting
