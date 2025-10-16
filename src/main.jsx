import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css'
import App from './App.jsx'
import Warning from './Warning.jsx'

const MyRouter = createBrowserRouter([
  {
    path: "/",
    element: <App/>
  },
  {
    path: "/warning",
    element: <Warning />
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={MyRouter} />
  </StrictMode>,
)
