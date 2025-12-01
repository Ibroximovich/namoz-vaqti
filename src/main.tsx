
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { SelectContext } from './context/Context.tsx'

createRoot(document.getElementById('root')!).render(
  <SelectContext>
      <App />
  </SelectContext>
  
)
