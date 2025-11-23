import './App.css'
import DashboardLayout from './components/DashboardLayout'
import { ThemeProvider } from './components/ThemeContext'

function App() {
  return (
    <div className="App">
      <ThemeProvider>
        <DashboardLayout />
      </ThemeProvider>
    </div>
  )
}

export default App
