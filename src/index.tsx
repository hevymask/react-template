import { createRoot } from 'react-dom/client'
import { StrictMode } from 'react'
import '@/index.css'

import { RouterProvider } from '@/components/provider/router'
import { ThemeProvider } from '@/components/provider/theme'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider />
    <ThemeProvider />
  </StrictMode>
)
