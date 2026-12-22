
import './style.css'
import Reviews from './Reviews.jsx'
import Contact from './Contact.jsx'
import { useState } from 'react'
import Footer from './Footer.jsx'

// =========================================
// NAVIGACE
// =========================================

function Navigation() {
    return (
        <nav className="main-nav" aria-label="Hlavní navigace">
            <a href="#uvod" className="logo">TRÉNINK NA MÍRU</a>

            <p className="nav-tagline">POHYB, KTERÝ DÁVÁ SMYSL</p>

            <div className="nav-links">
                <a href="#uvod">Úvod</a>
                <a href="#trenink">Možnosti tréninku</a>
                <a href="#omne">O mně</a>
                <a href="#cenik">Ceník</a>
                <a href="#recenze">Recenze</a>
                <a href={`${import.meta.env.BASE_URL}blog/`}>Blog</a>
                <a href="#kontakt">Kontakt</a>
            </div>

            <details className="mobile-menu">
                <summary aria-label="Otevřít navigaci">☰</summary>
                <div className="mobile-links">
                    <a href="#uvod">Úvod</a>
                    <a href="#trenink">Možnosti tréninku</a>
                    <a href="#omne">O mně</a>
                    <a href="#cenik">Ceník</a>
                    <a href="#recenze">Recenze</a>
                    <a href={`${import.meta.env.BASE_URL}blog/`}>Blog</a>
                    <a href="#kontakt">Kontakt</a>
                </div>
            </details>
        </nav>
    )
}


// =========================================
// ÚVODNÍ BANNER
// =========================================

function Hero() {
    return (
        <header className="hero" id="uvod">
            <img
                className="hero-background"
                src={`${import.meta.env.BASE_URL}images/klara-beh.jpg`}
                alt=""
                aria-hidden="true"
            />

            <div className="hero-content">
                <p className="eyebrow">
                    OSOBNÍ TRÉNINKY • PRAHA A OKOLÍ
                </p>

                <h1>Trénink na míru</h1>

                <p className="subtitle">
                    SÍLA • KONDICE • TECHNIKA • ZDRAVĚJŠÍ TY
                </p>

                <p className="hero-description">
                    Kvalitní trénink s profesionálním přístupem.
                    Individuálně, s respektem k tvým možnostem a cílům.
                </p>

                <div className="hero-features">
                    <div className="hero-feature">
                        <span>01</span>
                        <p>Individuální přístup</p>
                    </div>
                    <div className="hero-feature">
                        <span>02</span>
                        <p>Dlouhodobé výsledky</p>
                    </div>
                    <div className="hero-feature">
                        <span>03</span>
                        <p>Síla a kondice</p>
                    </div>
                    <div className="hero-feature">
                        <span>04</span>
                        <p>Pro začátečníky i pokročilé</p>
                    </div>
                </div>

                <a href="#kontakt" className="hero-button">
                    Domluvit trénink <span aria-hidden="true">→</span>
                </a>
            </div>
        </header>
    )
}


// =========================================
// MOŽNOSTI TRÉNINKU
// =========================================

function Training({ onSelectTraining }) {
    return (
        <section className="training" id="trenink">

            <div className="training-heading">
                <h2>Možnosti tréninku</h2>
                <p>
                    Vyber si prostředí, ve kterém se budeš cítit nejlépe.
                </p>
            </div>

            <div className="training-cards">

                <article className="training-card">
                    <div className="training-image">
                        <img
                            src={`${import.meta.env.BASE_URL}images/fitness.jpg`}
                            alt="Fitness centrum Future Fitness"
                        />

                        <div className="training-badge">
                            <span className="training-icon">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                                    <circle cx="12" cy="10" r="2.5" />
                                </svg>
                            </span>
                            <strong>Primární místo tréninků</strong>
                        </div>
                    </div>

                    <h3>Future Fitness Dobřejovice</h3>
                    <p>Trénink v moderním a plně vybaveném fitness centru.</p>

                    <ul>
                        <li>moderní, plně vybavené fitness centrum</li>
                        <li>příjemné a profesionální prostředí</li>
                        <li>snadná dostupnost a parkování</li>
                        <li>možnost využití MultiSport</li>
                    </ul>

                    <a
                        href="#kontakt"
                        className="contact-button training-button"
                        onClick={() => onSelectTraining('Jednorázový osobní trénink')}
                    >
                        Objednat trénink →
                    </a>
                </article>


                <article className="training-card">
                    <div className="training-image">
                        <img
                            src={`${import.meta.env.BASE_URL}images/workout.jpg`}
                            alt="Venkovní workoutové hřiště"
                        />

                        <div className="training-badge">
                            <span className="training-icon">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M12 2 6 10h4l-5 7h6v5h2v-5h6l-5-7h4Z" />
                                </svg>
                            </span>
                            <strong>Venkovní workout</strong>
                        </div>
                    </div>

                    <h3>Venkovní workout</h3>
                    <p>
                        Trénink na čerstvém vzduchu, přizpůsobený tvým možnostem.
                    </p>

                    <ul>
                        <li>síla, kondice a mobilita</li>
                        <li>cvičení s vlastní vahou</li>
                        <li>ideální v teplejším období</li>
                        <li>lokalita podle domluvy</li>
                    </ul>

                    <strong>BEZ PŘÍPLATKU</strong>

                    <a
                        href="#kontakt"
                        className="contact-button training-button"
                        onClick={() => onSelectTraining('Jednorázový osobní trénink')}
                    >
                        Objednat trénink →
                    </a>
                </article>


                <article className="training-card">
                    <div className="training-image">
                        <img
                            src={`${import.meta.env.BASE_URL}images/online.jpg`}
                            alt="Online osobní trénink"
                        />

                        <div className="training-badge">
                            <span className="training-icon">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <rect x="3" y="4" width="18" height="13" rx="1" />
                                    <path d="M2 21h20M9 17l-1 4m7-4 1 4" />
                                </svg>
                            </span>
                            <strong>Online trénink</strong>
                        </div>
                    </div>

                    <h3>Online trénink</h3>
                    <p>
                        Individuální plán, se kterým můžeš cvičit odkudkoliv.
                    </p>

                    <ul>
                        <li>individuální plán na 4 týdny</li>
                        <li>úvodní konzultace</li>
                        <li>videoukázky cviků</li>
                        <li>vhodné i pro klienty mimo Prahu</li>
                    </ul>

                    <strong>Od 1 490 Kč</strong>

                    <a
                        href="#kontakt"
                        className="contact-button training-button"
                        onClick={() => onSelectTraining('Individuální tréninkový plán (online)')}
                    >
                        Objednat online trénink →
                    </a>
                </article>

            </div>


            <div className="training-extra">
                <div className="extra-icon">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 11 7 6h10l2 5" />
                        <path d="M3 11h18l1 7H2l1-7Z" />
                        <circle cx="6" cy="18" r="1.5" />
                        <circle cx="18" cy="18" r="1.5" />
                        <path d="M5 11h14" />
                    </svg>
                </div>

                <div className="extra-heading">
                    <h3>Individuální dojezd do privátního fitness</h3>
                    <span>VÝJIMEČNĚ</span>
                </div>

                <p>
                    Po domluvě je možnost tréninku v jiném privátním
                    fitness v blízkém okolí, a to výjimečně podle mých
                    časových možností.
                </p>

                <a
                    href="#kontakt"
                    className="contact-button training-extra-button"
                    onClick={() => onSelectTraining('Individuální dojezd do privátního fitness')}
                >
                    Nezávazně se zeptat →
                </a>
            </div>
        </section>
    )
}


// =========================================
// O MNĚ
// =========================================

function About() {
    return (
        <section className="about" id="omne">

            <div className="about-heading">
                <h2>O mně</h2>
            </div>

            <div className="about-profile">
                <div className="about-photo">
                    <img
                        src={`${import.meta.env.BASE_URL}images/omne.jpg`}
                        alt="Portrét osobní trenérky Klárky"
                    />
                </div>

                <div className="about-intro">
                    <p className="eyebrow">POZNEJ SVOU TRENÉRKU</p>
                    <h3>Ahoj, já jsem Klárka</h3>

                    <p>
                        [Prostor pro osobní představení trenérky.
                        Jak se dostala ke sportu, proč se rozhodla
                        věnovat trénování a co ji na této práci baví.]
                    </p>

                    <p>
                        [Další osobní informace, které ji vystihují
                        a pomohou návštěvníkům ji lépe poznat.]
                    </p>
                </div>
            </div>


            <div className="about-info">

                <article className="about-item">
                    <div className="about-item-heading">
                        <span className="about-icon">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M2 9 12 4l10 5-10 5L2 9Z" />
                                <path d="M6 11v5c3.5 2.5 8.5 2.5 12 0v-5" />
                                <path d="M22 9v6" />
                            </svg>
                        </span>
                        <h3>Vzdělání a přístup</h3>
                    </div>

                    <p>
                        Vystudovala jsem bakalářský obor VŠTVS Palestra –
                        sportovní diagnostika a výživové poradenství,
                        mám fitness kurz pod MŠMT. Sama aktivně sportuji –
                        fitness, vytrvalostní běh, jezdectví.
                        Vzdělávám se dále na workshopech, jako je
                        obezitologie, atletický kurz, kondiční příprava,
                        fyzio cvičení atd.
                    </p>
                </article>


                <article className="about-item">
                    <div className="about-item-heading">
                        <span className="about-icon">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
                            </svg>
                        </span>
                        <h3>Můj cíl</h3>
                    </div>

                    <p>
                        Předávat správné pohybové návyky do života.
                        Pomoci ti naučit se dobře a efektivně hýbat,
                        osvojit si základní pohybové vzorce, budovat
                        sílu a kondici a cítit se lépe ve svém těle.
                        Tréninky přizpůsobuji individuálním potřebám –
                        ať už začínáš, nebo se chceš zdokonalovat
                        a posouvat dál kvůli sobě, nebo svému sportu.
                    </p>
                </article>


                <article className="about-item">
                    <div className="about-item-heading">
                        <span className="about-icon">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <circle cx="12" cy="12" r="9" />
                                <circle cx="12" cy="12" r="5" />
                                <circle cx="12" cy="12" r="1.5" />
                            </svg>
                        </span>
                        <h3>Pro koho je trénink?</h3>
                    </div>

                    <ul>
                        <li>začátečníky, kteří se chtějí naučit základy</li>
                        <li>pokročilé, kteří chtějí posunout svůj výkon</li>
                        <li>rekreační sportovce i závodníky</li>
                        <li>
                            ty, kteří chtějí zlepšit pohyb, sílu,
                            kondici a celkovou fyzickou zdatnost
                        </li>
                    </ul>
                </article>

            </div>
        </section>
    )
}


// =========================================
// CENÍK
// =========================================


function Pricing({ onSelectTraining }) {
    const prices = [
        {
            title: 'Úvodní konzultace',
            description: 'Telefonicky • cca 10 minut',
            price: 'ZDARMA',
            training: 'Úvodní konzultace',
        },
        {
            title: 'První zkušební trénink',
            description: '60 minut • seznámení a základní diagnostika',
            price: '600 Kč',
            training: 'První zkušební trénink',
        },
        {
            title: 'Jednorázový osobní trénink',
            description: '60 minut • trénink na míru podle tvých cílů',
            price: '900 Kč',
            training: 'Jednorázový osobní trénink',
        },
        {
            title: 'Trénink ve dvojici',
            description: '60 minut • trénink ve dvou',
            price: '700 Kč / osoba',
            training: 'Trénink ve dvojici',
        },
        {
            title: 'Individuální tréninkový plán (online)',
            description: 'Plán na 4 týdny na míru podle tvých cílů, zkušeností a vybavení',
            price: 'Od 1 490 Kč',
            training: 'Individuální tréninkový plán (online)',
        },
        {
            title: 'Balíček 5 tréninků',
            description: '60 minut • platnost 3 měsíce',
            price: '4 400 Kč',
            training: 'Balíček 5 tréninků',
        },
        {
            title: 'Balíček 10 tréninků',
            description: '60 minut • platnost 3 měsíce',
            price: '8 500 Kč',
            training: 'Balíček 10 tréninků',
        },
    ]

    return (
        <section className="pricing" id="cenik">

            <div className="pricing-heading">
                <h2>Ceník tréninků</h2>

                <p>
                    Individuální přístup a trénink podle tvých cílů.
                    Vyber si službu a můžeš rovnou odeslat nezávaznou poptávku.
                </p>
            </div>

            {prices.map((item) => (
                <div
                    className="price-item"
                    key={item.training}
                    role="button"
                    tabIndex={0}
                    onClick={() => onSelectTraining(item.training)}
                    onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                            event.preventDefault()
                            onSelectTraining(item.training)
                        }
                    }}
                >
                    <div className="price-description">
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                    </div>

                    <strong>{item.price}</strong>
                </div>
            ))}

        </section>
    )
}



// =========================================
// HLAVNÍ APLIKACE
// =========================================

function App() {
    const [selectedTraining, setSelectedTraining] = useState('')

    function handleSelectTraining(training) {
        setSelectedTraining(training)

        document.getElementById('kontakt')?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        })
    }

    return (
        <>
            <Navigation />
            <Hero />

            <main>
                <Training onSelectTraining={handleSelectTraining} />
                <About />
                <Pricing onSelectTraining={handleSelectTraining} />
                <Reviews />
                <Contact
                    selectedTraining={selectedTraining}
                    onTrainingChange={setSelectedTraining}
                />
            </main>

            <Footer />
        </>
    )
}

export default App