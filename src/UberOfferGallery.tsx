import { useRef, useState } from "react"
import { AUDIBLE_HERO, AUDIBLE_OFFER, AUDIBLE_STORE_CAPTURE, CARD_W, UBER_TEXT } from "./UberOfferCard"
import "./uber-offer-gallery.css"

const formats = [
    { label: "One-word lesson", brand: "Duolingo", title: "One breakfast word. A free week of Super.", claim: "Claim free week", reward: "7 days of Super Duolingo", meta: "Spanish · Weekly pass" },
    { label: "Audiobook", brand: AUDIBLE_OFFER.label, title: AUDIBLE_OFFER.headline, claim: AUDIBLE_OFFER.primary, reward: "Audible: Audiobooks & Podcasts", meta: AUDIBLE_OFFER.disclaimer },
] as const

type Step = "offer" | "ready" | "claimed" | "dismissed"

function Offer({ index }: { index: number }) {
    const format = formats[index]
    const audible = format.brand === AUDIBLE_OFFER.label
    const [step, setStep] = useState<Step>("offer")
    const [wrongAnswer, setWrongAnswer] = useState(false)

    function reset() {
        setWrongAnswer(false)
        setStep("offer")
    }
    function action(text: string, click: () => void, secondary = false) {
        return <button type="button" className={secondary ? "uf-secondary" : undefined} onClick={click}>{text}</button>
    }

    let message: string
    const finished = step === "claimed" || step === "dismissed"
    if (step === "claimed") {
        message = format.reward
    } else if (step === "dismissed") {
        message = "Your breakfast is being prepared."
    } else if (step === "ready") {
        message = "That’s right. Pan means bread."
    } else if (audible) {
        message = AUDIBLE_OFFER.badge ?? ""
    } else {
        message = wrongAnswer ? "Butter is mantequilla. What does pan mean?" : "What does “pan” mean in Spanish?"
    }

    return <article className="uf-card" style={{ maxWidth: CARD_W, fontFamily: UBER_TEXT }} aria-label={format.brand + " offer"}>
        <div className="uf-creative">
        {audible ? <img className={step === "claimed" ? "uf-audible-store" : "uf-audible"} src={step === "claimed" ? AUDIBLE_STORE_CAPTURE : AUDIBLE_HERO} alt=""/> :
            <div className="uf-art uf-letters" aria-hidden="true">{["p", "a", "n"].map(letter => <b key={letter}>{letter}</b>)}</div>}
        {!audible && step === "offer" && <div className="uf-tools" role="group" aria-label="Answer the lesson">
            {action("Bread", () => setStep("ready"))}{action("Butter", () => setWrongAnswer(true))}
        </div>}
        </div>
        <div className="uf-copy">
            <small>{format.brand}</small>
            <div aria-live="polite" aria-atomic="true">
                <h3>{step === "claimed" ? (audible ? "App Store preview" : "Offer claimed") : step === "dismissed" ? "Back to your order" : format.title}</h3>
                <p>{message}</p>
            </div>
            {finished ? <button type="button" className="uf-replay" onClick={reset}>Replay offer</button> :
                <div className="uf-actions">
                    {action(format.claim, () => setStep("claimed"))}
                    {action("Not now", () => setStep("dismissed"), true)}
                </div>}
            <div className="uf-meta"><span>{format.meta}</span><span>Ad</span></div>
        </div>
    </article>
}

export default function UberOfferGallery() {
    const track = useRef<HTMLDivElement>(null)
    const [active, setActive] = useState(0)
    function select(index: number) {
        const el = track.current
        if (el) el.scrollTo({ left: index * el.clientWidth, behavior: "instant" })
        setActive(index)
    }
    return <div className="uf-gallery" id="offer-formats" role="region" aria-label="Interactive Uber Eats offer formats">
        <div className="uf-track" ref={track} onScroll={e => {
            const el = e.currentTarget
            if (el.clientWidth) setActive(Math.max(0, Math.min(formats.length - 1, Math.round(el.scrollLeft / el.clientWidth))))
        }}>
            {formats.map((format, index) => <div className="uf-slide" key={format.brand} aria-hidden={active !== index} inert={active !== index}><Offer index={index}/></div>)}
        </div>
        <div className="uf-picker" role="group" aria-label="Choose an offer format">{formats.map((format, index) =>
            <button key={format.brand} type="button" aria-pressed={active === index} onClick={() => select(index)}>{format.label}</button>)}</div>
    </div>
}
