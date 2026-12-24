
import { StrictMode, useLayoutEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import App from './App.jsx'
import Blog from './Blog.jsx'

// Rozpoznání, kterou stránku má React zobrazit
const pathname = window.location.pathname

const isBlogPage =
    pathname.endsWith('/blog/') ||
    pathname.endsWith('/blog') ||
    pathname.endsWith('/blog.html')

// Po vykreslení stránky přejdeme na požadovanou sekci
function AppRouter() {
    useLayoutEffect(() => {
        // Na blogu není potřeba řešit kotvy hlavní stránky
        if (isBlogPage || !window.location.hash) {
            return
        }

        const targetId = decodeURIComponent(
            window.location.hash.slice(1)
        )

        const targetElement = document.getElementById(targetId)

        if (targetElement) {
            targetElement.scrollIntoView({
                block: 'start',
            })
        }
    }, [])

    return isBlogPage ? <Blog /> : <App />
}

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <AppRouter />
    </StrictMode>,
)
