
function Footer() {
    return (
        <footer className="footer">

            <div className="footer-content">

                <div className="footer-brand">
                    <a href="#uvod" className="footer-logo">
                        TRÉNINK NA MÍRU
                    </a>

                    <p>
                        Pohyb, který dává smysl.
                        Trénink podle tebe a tvých cílů.
                    </p>
                </div>

                <div className="footer-navigation">
                    <h3>Rychlé odkazy</h3>

                    <a href="#uvod">Úvod</a>
                    <a href="#trenink">Možnosti tréninku</a>
                    <a href="#omne">O mně</a>
                    <a href="#cenik">Ceník</a>
                    <a href="#recenze">Recenze</a>
                    <a href="/blog.html">Blog</a>
                    <a href="#kontakt">Kontakt</a>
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
                    href="#uvod"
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
