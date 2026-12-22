
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import App from './App.jsx'
import Blog from './Blog.jsx'

// Rozpoznání, kterou stránku má React zobrazit
const isBlogPage = window.location.pathname.endsWith('/blog.html')

createRoot(document.getElementById('root')).render(
    <StrictMode>
        {isBlogPage ? <Blog /> : <App />}
    </StrictMode>,
)
