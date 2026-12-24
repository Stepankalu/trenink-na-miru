
import { useEffect, useState } from 'react'

const reviews = [
    {
        id: 1,
        text: `S tréninky pod vedením Kláry jsem velmi spokojený.
Oceňuji především profesionální a zároveň přátelský přístup, individuální vedení a důraz na správnou techniku jednotlivých cviků.
Tréninky mají smysl a probíhají v příjemné atmosféře.
I když nás čeká ještě dost práce, za mě jednoznačně doporučuji. 😊`,
        author: 'Tomáš Hrabal',
        role: null,
        date: '2026-12-21',
        photo: null,
    },
    {
        id: 2,
        text: `Zatím mám za sebou jen jeden trénink s Klárkou, ale už při něm bylo vidět, že jí záleží na přípravě a že se snaží každého poznat, pochopit, co je jeho cílem, a najít cestu, jak ho k němu dovést.
Provedla mě pár cviky, při kterých si udělala obrázek o mém současném stavu a zjistila, kolik práce ji bude stát mě dát dohromady. 😄
Co se mi na Klárce líbí, je její přístup. Zajímá ji, proč k ní chodíte, čeho chcete dosáhnout a na čem potřebujete zapracovat. Nejde jí jen o to, abyste si odcvičili hodinu a šli domů.
Celý trénink se nesl v přátelském duchu, ale zároveň vám Klárka nedá nic zadarmo, což mi vyhovuje. Jsem zvědavá, kam se společně posuneme, a těším se na další tréninky.`,
        author: 'Bára Nožková',
        role: null,
        date: '2026-12-18',
        photo: null,
    },
    {
        id: 3,
        text: `Stačil jeden trénink, aby Klárka identifikovala moje slabiny a našla potenciál ke zlepšení dosavadní silové přípravy, která u mě doplňuje běžecký a běžkařský trénink. Pravidelně se potkáváme osobně, ale připravuje i plán na dálku pro ostatní “silové” dny - vždy podle mých časových možností a podle náročnosti běžeckých tréninků. Takže výsledky přišly rychle. Jo, šikanuje mě, vás bude taky, ale budete to milovat. :)`,
        author: 'Michal Včeliš',
        role: '',
        date: '2026-12-23',
        photo: `${import.meta.env.BASE_URL}images/recenze-03.jpg`,
    },
]

// Formátování data do českého formátu
function formatReviewDate(date) {
    if (!date) return null

    return new Intl.DateTimeFormat('cs-CZ').format(
        new Date(`${date}T00:00:00`)
    )
}

function ReviewCard({ review, onOpen }) {
    const maxLength = 180
    const hasLongText = review.text.length > maxLength

    const preview = hasLongText
        ? `${review.text.slice(0, maxLength).trimEnd()}…`
        : review.text

    return (
        <article className="review-card">
            <span className="review-quote" aria-hidden="true">„</span>

            <div className="review-content">
                <p className="review-placeholder">{preview}</p>

                {review.photo && (
                    <img
                        src={review.photo}
                        alt={`Fotografie k recenzi od ${review.author}`}
                        className="review-card-photo"
                        loading="lazy"
                    />
                )}

                {hasLongText && (
                    <button
                        type="button"
                        className="review-toggle"
                        onClick={() => onOpen(review)}
                    >
                        Přečíst celou recenzi
                    </button>
                )}
            </div>

            <div className="review-author">
                <span className="review-avatar" aria-hidden="true">
                    {String(review.id).padStart(2, '0')}
                </span>

                <div>
                    <strong>{review.author}</strong>
                    <span>{review.role}</span>

                    {review.date && (
                        <small className="review-date">
                            Přidáno {formatReviewDate(review.date)}
                        </small>
                    )}
                </div>
            </div>
        </article>
    )
}

function ReviewModal({ review, onClose }) {
    useEffect(() => {
        if (!review) return

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                onClose()
            }
        }

        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        window.addEventListener('keydown', handleKeyDown)

        return () => {
            document.body.style.overflow = previousOverflow
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [review, onClose])

    if (!review) return null

    return (
        <div
            className="review-modal-overlay"
            onClick={(event) => {
                if (event.target === event.currentTarget) {
                    onClose()
                }
            }}
        >
            <div
                className="review-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="review-modal-title"
            >
                <button
                    type="button"
                    className="review-modal-close"
                    onClick={onClose}
                    aria-label="Zavřít recenzi"
                >
                    ×
                </button>

                <span className="review-quote" aria-hidden="true">„</span>

                <p className="review-modal-eyebrow">
                    ZKUŠENOSTI KLIENTŮ
                </p>

                <h2 id="review-modal-title">
                    Recenze od {review.author}
                </h2>

                <p className="review-modal-text">
                    {review.text}
                </p>

                {review.photo && (
                    <img
                        src={review.photo}
                        alt={`Fotografie k recenzi od ${review.author}`}
                        className="review-photo"
                    />
                )}

                <div className="review-modal-author">
                    <strong>{review.author}</strong>
                    <span>{review.role}</span>

                    {review.date && (
                        <small className="review-date">
                            Přidáno {formatReviewDate(review.date)}
                        </small>
                    )}
                </div>
            </div>
        </div>
    )
}

function Reviews() {
    const [selectedReview, setSelectedReview] = useState(null)

    return (
        <>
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
                    {reviews.map((review) => (
                        <ReviewCard
                            key={review.id}
                            review={review}
                            onOpen={setSelectedReview}
                        />
                    ))}
                </div>
            </section>

            <ReviewModal
                review={selectedReview}
                onClose={() => setSelectedReview(null)}
            />
        </>
    )
}

export default Reviews
