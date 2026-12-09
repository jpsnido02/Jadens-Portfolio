import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react"
import "./click-word.css"

/** The word's gradient and underline share one wipe and one finish point. */
export default function ClickWord() {
    const [startFront, setStartFront] = useState<number | null>(null)
    const running = startFront !== null
    const letters = useRef<HTMLSpanElement>(null)
    useLayoutEffect(() => {
        const word = letters.current!
        const measure = () => {
            const bounds = word.getBoundingClientRect()
            word.style.setProperty("--word-width", `${bounds.width}px`)
            word.querySelectorAll<HTMLElement>(".click-letter").forEach(letter => {
                const glyph = letter.getBoundingClientRect()
                const left = glyph.left - bounds.left
                letter.style.setProperty("--glyph-left", `${left}px`)
                letter.style.setProperty("--glyph-right", `${left + glyph.width}px`)
                letter.style.setProperty("--glyph-width", `${glyph.width}px`)
            })
            // Both palettes use the same letter-group boundaries. Reversing
            // their coordinates would put a color seam inside the I and K.
            if (bounds.width > 0) {
                const glyphs = word.querySelectorAll<HTMLElement>(".click-letter")
                const afterCL = glyphs[2].getBoundingClientRect().left - bounds.left
                const afterIC = (glyphs[4].getBoundingClientRect().left - bounds.left) / bounds.width * 100
                const host = word.parentElement!
                const typography = getComputedStyle(host)
                const inkPadding = parseFloat(typography.fontSize) * .24
                const tracking = parseFloat(typography.letterSpacing) || 0
                host.style.setProperty("--click-peek", `${(afterCL + inkPadding / 2) / (bounds.width + inkPadding)}`)
                host.style.setProperty("--click-first-stop", `${afterCL / bounds.width * 100}%`)
                host.style.setProperty("--click-second-stop", `${afterIC}%`)
                // Negative tracking can put the c's ink beyond its advance box.
                host.style.setProperty("--click-c-overhang", `${Math.max(0, -tracking) / bounds.width * 100}%`)
            }
        }
        measure()
        const observer = new ResizeObserver(measure)
        observer.observe(word)
        return () => observer.disconnect()
    }, [])
    useEffect(() => {
        if (!running) return
        const mq = matchMedia("(prefers-reduced-motion: reduce)")
        const timer = mq.matches ? window.setTimeout(() => setStartFront(null), 600) : undefined
        const stopForReducedMotion = () => { if (mq.matches) setStartFront(null) }
        mq.addEventListener("change", stopForReducedMotion)
        return () => { window.clearTimeout(timer); mq.removeEventListener("change", stopForReducedMotion) }
    }, [running])
    return <button type="button"
        className={`click-word${running ? " is-running" : ""}`}
        style={running ? { "--click-start": startFront } as CSSProperties : undefined}
        data-primed={startFront !== null && startFront > 0 || undefined}
        onClick={event => {
            if (running) return
            const front = parseFloat(getComputedStyle(event.currentTarget).getPropertyValue("--click-front"))
            setStartFront(front || 0)
        }}
        aria-label="click." title="Play the color fill" aria-busy={running}
        onAnimationEnd={event => {
            if (event.target === event.currentTarget && (event.animationName === "click-transfer" || event.animationName === "click-transfer-primed")) {
                setStartFront(null)
            }
        }}>
        <span ref={letters} className="click-letters" aria-hidden="true">
            {"click.".split("").map((letter,index) => <span className="click-letter" key={index} style={{ "--letter-index": index } as CSSProperties}><span className="click-base">{letter}</span><span className="click-ink">{letter}</span></span>)}
        </span>
        <span className="click-line-track" aria-hidden="true"><span className="click-line" /></span>
    </button>
}
