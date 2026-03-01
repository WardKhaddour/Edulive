import { QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import client from './common/configs/react-query.config'
import { NotificationContainer } from './common/ui/components'
import { routes } from './common/ui/routes'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={client}>
      <ReactQueryDevtools />
      <div className='h-screen font-nunito'>
        <RouterProvider router={createBrowserRouter(routes)} />
      </div>
      <NotificationContainer />
    </QueryClientProvider>
  </React.StrictMode>,
)
