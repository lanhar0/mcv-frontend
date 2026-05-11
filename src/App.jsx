import Casino from './components/layout/HomePage'
import { LanguageProvider } from './context/LanguageContext'
import './App.css'

function App() {
  return (
    <LanguageProvider>
      <Casino />
    </LanguageProvider>
  )
}

export default App
