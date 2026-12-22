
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
                        S tréninky pod vedením Kláry jsem velmi spokojený.
                        Oceňuji především profesionální a zároveň přátelský přístup, individuální vedení a
                        důraz na správnou techniku jednotlivých cviků.
                        Tréninky mají smysl a probíhají v příjemné atmosféře.
                        I když nás čeká ještě dost práce, za mě jednoznačně doporučuji. 😊
                        </p>
                    </div>

                    <div className="review-author">
                        <span className="review-avatar" aria-hidden="true">
                            01
                        </span>

                        <div>
                            <strong>Tomáš Hrabal</strong>
                            <span>Key Account manager</span>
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
                        Zatím mám za sebou jen jeden trénink s Klárkou, ale už při něm bylo vidět, že
                        jí záleží na přípravě a že se snaží každého poznat, pochopit,
                        co je jeho cílem, a najít cestu, jak ho k němu dovést.
                        Provedla mě pár cviky, při kterých si udělala obrázek o mém
                        současném stavu a zjistila, kolik práce ji bude stát mě dát dohromady. 😄
                        Co se mi na Klárce líbí, je její přístup. Zajímá ji, proč k ní chodíte, čeho chcete dosáhnout a na čem potřebujete zapracovat. Nejde jí jen o to, abyste si odcvičili hodinu a šli domů.
                        Celý trénink se nesl v přátelském duchu, ale zároveň vám Klárka nedá nic zadarmo, což mi vyhovuje. Jsem zvědavá, kam se společně posuneme, a těším se na další tréninky.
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
