// Build sırasında scripts/prerender.js tarafından kullanılır, tarayıcıya gitmez.
import { StrictMode, createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'

export { routes } from './content'
export { notFoundPage } from './content/pages'
export { SITE_URL, renderHead } from './content/head'
export { SOURCES, TERMS } from './content/glossary'

export const render = (location) => renderToString(
  createElement(StrictMode, null,
    createElement(StaticRouter, { location }, createElement(App))),
)
