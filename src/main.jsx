import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { TasksProvider } from './features/tasks/context/TasksProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TasksProvider>
    <BrowserRouter>
    <App />
    </BrowserRouter>
    </TasksProvider>
  </StrictMode>,
)
