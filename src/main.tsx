import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import PaginationDemo from './PaginationDemo.tsx'
import DebounceDemo from './DebounceDemo.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <PaginationDemo/> */}
    <DebounceDemo/>
  </StrictMode>,
)
