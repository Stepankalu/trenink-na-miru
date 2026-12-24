
function Footer({ isBlog = false }) {
    const baseUrl = import.meta.env.BASE_URL

    const homeLink = (section) =>
        isBlog ? `${baseUrl}#${section}` : `#${section}`

    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-brand">
                    <a href={homeLink('uvod')} className="footer-logo">
                        TRÉNINK NA MÍRU
                    </a>

                    <p>
                        Pohyb, který dává smysl.
                        Trénink podle tebe a tvých cílů.
                    </p>
                </div>

                <div className="footer-navigation">
                    <h3>Rychlé odkazy</h3>

                    <div className="footer-links-grid">
                        <div>
                            <a href={homeLink('uvod')}>Úvod</a>
                            <a href={homeLink('trenink')}>Možnosti tréninku</a>
                            <a href={homeLink('omne')}>O mně</a>
                            <a href={homeLink('galerie')}>Galerie</a>
                        </div>

                        <div>
                            <a href={homeLink('cenik')}>Ceník</a>
                            <a href={homeLink('recenze')}>Recenze</a>
                            <a href={`${baseUrl}blog/`}>Blog</a>
                            <a href={homeLink('kontakt')}>Kontakt</a>
                        </div>
                    </div>
                </div>

                <div className="footer-social">
                    <h3>Sleduj mě</h3>

                    <a
                        href="https://www.instagram.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Instagram ↗
                    </a>
                </div>
            </div>

            <div className="footer-bottom">
                <p>
                    © 2026 Trénink na míru. Všechna práva vyhrazena.
                </p>
            </div>

            <a
                href={isBlog ? '#top' : '#uvod'}
                className="back-to-top"
                aria-label="Zpět na začátek stránky"
            >
                ↑
                <span>Zpět nahoru</span>
            </a>
        </footer>
    )
}

export default Footer
