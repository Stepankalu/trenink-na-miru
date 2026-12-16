
function Reviews() {
    return (
        <section className="reviews" id="recenze">

            <div className="reviews-heading">
                <p className="eyebrow">ZKUŠENOSTI KLIENTŮ</p>

                <h2>Řekli o mně</h2>

                <p>
                    Každý pokrok začíná prvním krokem.
                    A zkušenosti klientů jsou tou nejlepší inspirací.
                </p>
            </div>


            <div className="reviews-grid">

                {/* RECENZE 1 */}
                <article className="review-card">

                    <span className="review-quote" aria-hidden="true">
                        „
                    </span>

                    <div className="review-content">
                        <p className="review-placeholder">
                            Na první zkušenosti a příběhy klientů právě čekáme.
                            Brzy tu najdeš jejich dojmy a zkušenosti z tréninků.
                        </p>
                    </div>

                    <div className="review-author">
                        <span className="review-avatar" aria-hidden="true">
                            01
                        </span>

                        <div>
                            <strong>Vaše zkušenosti</strong>
                            <span>Již brzy</span>
                        </div>
                    </div>

                </article>


                {/* RECENZE 2 */}
                <article className="review-card">

                    <span className="review-quote" aria-hidden="true">
                        „
                    </span>

                    <div className="review-content">
                        <p className="review-placeholder">
                            Každý trénink je jiný a každý pokrok se počítá.
                            Těšíme se, až se s tebou podělíme o další příběhy.
                        </p>
                    </div>

                    <div className="review-author">
                        <span className="review-avatar" aria-hidden="true">
                            02
                        </span>

                        <div>
                            <strong>Vaše zkušenosti</strong>
                            <span>Již brzy</span>
                        </div>
                    </div>

                </article>


                {/* RECENZE 3 */}
                <article className="review-card">

                    <span className="review-quote" aria-hidden="true">
                        „
                    </span>

                    <div className="review-content">
                        <p className="review-placeholder">
                            Síla, sebevědomí a radost z pohybu.
                            Brzy tu přibudou zkušenosti těch,
                            kteří se rozhodli začít.
                        </p>
                    </div>

                    <div className="review-author">
                        <span className="review-avatar" aria-hidden="true">
                            03
                        </span>

                        <div>
                            <strong>Vaše zkušenosti</strong>
                            <span>Již brzy</span>
                        </div>
                    </div>

                </article>

            </div>

        </section>
    )
}

export default Reviews
