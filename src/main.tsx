import { createRoot } from 'react-dom/client'
import { App } from './views/App'
import './styles/charts.css'
import './styles/base.css'
import './styles/research.css'

createRoot(document.getElementById('root')!).render(<App />)
