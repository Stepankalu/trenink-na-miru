
import './style.css'
import Footer from './Footer.jsx'

const baseUrl = import.meta.env.BASE_URL

// =========================================
// NAVIGACE BLOGU
// =========================================

function BlogNavigation() {
    return (
        <nav className="main-nav" aria-label="Hlavní navigace" id="top">

            <a href={`${baseUrl}#uvod`} className="logo">
                TRÉNINK NA MÍRU
            </a>

            <p className="nav-tagline">
                POHYB, KTERÝ DÁVÁ SMYSL
            </p>

            <div className="nav-links">
                <a href={`${baseUrl}#uvod`}>Úvod</a>
                <a href={`${baseUrl}#trenink`}>Možnosti tréninku</a>
                <a href={`${baseUrl}#omne`}>O mně</a>
                <a href={`${baseUrl}#cenik`}>Ceník</a>
                <a href={`${baseUrl}#recenze`}>Recenze</a>
                <a href={`${baseUrl}blog/`} aria-current="page">Blog</a>
                <a href={`${baseUrl}#kontakt`}>Kontakt</a>
            </div>

            <details className="mobile-menu">
                <summary aria-label="Otevřít navigaci">☰</summary>

                <div className="mobile-links">
                    <a href={`${baseUrl}#uvod`}>Úvod</a>
                    <a href={`${baseUrl}#trenink`}>Možnosti tréninku</a>
                    <a href={`${baseUrl}#omne`}>O mně</a>
                    <a href={`${baseUrl}#cenik`}>Ceník</a>
                    <a href={`${baseUrl}#recenze`}>Recenze</a>
                    <a href={`${baseUrl}blog/`} aria-current="page">Blog</a>
                    <a href={`${baseUrl}#kontakt`}>Kontakt</a>
                </div>
            </details>

        </nav>
    )
}


// =========================================
// OBSAH BLOGU
// =========================================

function Blog() {
    return (
        <>
            <BlogNavigation />

            <main className="blog-page">

                <section className="blog-intro">

                    <p className="eyebrow">
                        BLOG A INSPIRACE
                    </p>

                    <h1>Ze světa tréninku</h1>

                    <p className="blog-lead">
                        Pohyb, zdraví a cesta k silnějšímu já.
                    </p>

                    <p className="blog-description">
                        Místo, kde najdeš praktické tipy, inspiraci
                        a rady ze světa fitness, zdravého pohybu
                        a životního stylu.
                    </p>

                </section>

                <section className="blog-coming-soon">

                    <div className="blog-coming-icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
                            <path d="M8 7h8M8 11h8" />
                        </svg>
                    </div>

                    <p className="eyebrow">UŽ BRZY</p>

                    <h2>Na novém obsahu pracujeme</h2>

                    <p>
                        Připravujeme pro tebe první články plné tipů,
                        inspirace a praktických rad, které můžeš
                        využít při svém tréninku i v každodenním životě.
                    </p>

                    <span className="blog-status">
                        ČLÁNKY PŘIPRAVUJEME
                    </span>

                    <a
                        href={`${baseUrl}#kontakt`}
                        className="blog-contact-button"
                    >
                        Máš otázku? Napiš mi →
                    </a>

                </section>

            </main>

            <Footer isBlog />
        </>
    )
}

export default Blog
