
function Contact({ selectedTraining, onTrainingChange }) {
    function handleSubmit(event) {
        event.preventDefault()
        alert('Formulář zatím není napojený na odesílání e-mailů.')
    }

    return (
        <section className="contact" id="kontakt">

            <div className="contact-heading">
                <p className="eyebrow">JSEM TU PRO TEBE</p>

                <h2>Pojďme se domluvit na tréninku</h2>

                <p>
                    Máš otázky nebo se chceš objednat na první trénink?
                    Napiš mi a společně najdeme cestu.
                </p>
            </div>

            <div className="contact-content">

                <div className="contact-info">
                    <h3>Ozvi se mi</h3>

                    <p>
                        Ráda ti odpovím na všechny otázky
                        a pomůžu ti s výběrem vhodného tréninku.
                    </p>

                    <div className="contact-detail">
                        <span>E-MAIL</span>
                        <a href="mailto:[EMAIL]">[EMAIL]</a>
                    </div>

                    <div className="contact-detail">
                        <span>TELEFON</span>
                        <a href="tel:[TELEFON]">[TELEFON]</a>
                    </div>

                    <div className="contact-detail">
                        <span>LOKALITA</span>
                        <p>Praha a okolí</p>
                    </div>
                </div>


                <form className="contact-form" onSubmit={handleSubmit}>

                    <h3>Napiš mi zprávu</h3>

                    <div className="form-group">
                        <label htmlFor="name">Jméno</label>

                        <input
                            type="text"
                            id="name"
                            name="name"
                            placeholder="Jak ti mám říkat?"
                            autoComplete="name"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">E-mail</label>

                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Tvůj e-mail"
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="trainingType">
                            O jaký trénink máš zájem?
                        </label>

                        <select
                            id="trainingType"
                            name="trainingType"
                            value={selectedTraining}
                            onChange={(event) => onTrainingChange(event.target.value)}
                            required
                        >
                            <option value="" disabled>
                                Vyber možnost
                            </option>

                            <option value="Úvodní konzultace">
                                Úvodní konzultace
                            </option>

                            <option value="První zkušební trénink">
                                První zkušební trénink
                            </option>

                            <option value="Jednorázový osobní trénink">
                                Jednorázový osobní trénink
                            </option>

                            <option value="Trénink ve dvojici">
                                Trénink ve dvojici
                            </option>

                            <option value="Individuální tréninkový plán (online)">
                                Individuální tréninkový plán (online)
                            </option>

                            <option value="Balíček 5 tréninků">
                                Balíček 5 tréninků
                            </option>

                            <option value="Balíček 10 tréninků">
                                Balíček 10 tréninků
                            </option>

                            <option value="Individuální dojezd do privátního fitness">
                                Individuální dojezd do privátního fitness – nezávazný dotaz
                            </option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="message">Zpráva</label>

                        <textarea
                            id="message"
                            name="message"
                            rows="5"
                            placeholder="Napiš mi, co máš na srdci..."
                            required
                        />
                    </div>

                    <button type="submit" className="contact-button">
                        Odeslat zprávu
                    </button>

                </form>

            </div>
        </section>
    )
}

export default Contact
