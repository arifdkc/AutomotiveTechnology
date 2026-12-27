// main.jsx
import './index.css' // bileşen stilleri bunu ezebilsin diye App'ten önce
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { normalizePath } from './content'

const container = document.getElementById('root')
const { route } = container.dataset // ön-render edilen sayfanın adresi (geliştirmede ve 404.html'de yok)

// Sayfa /blogs/otto.html gibi dosya adıyla açıldıysa adresi asıl rotaya çevir
if (route && window.location.pathname.endsWith('.html')) {
  window.history.replaceState(null, '', route + window.location.search + window.location.hash)
}

const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)

// HTML bu adres için üretildiyse devral, değilse (geliştirme, 404.html) baştan çiz
if (route && normalizePath(window.location.pathname) === route) {
  ReactDOM.hydrateRoot(container, app)
} else {
  ReactDOM.createRoot(container).render(app)
}
