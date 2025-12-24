import React from 'react'
import ReactDOM from 'react-dom/client'
import Login from './pages/login'
import { BrowserRouter } from 'react-router-dom'

const root = document.getElementById('root')

if (root) {
  ReactDOM.createRoot(root).render(
    <React.StrictMode>
       <BrowserRouter>
      <Login />
       </BrowserRouter>
  </React.StrictMode>
  )
}
