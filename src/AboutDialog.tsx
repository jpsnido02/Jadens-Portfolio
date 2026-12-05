import { useLayoutEffect, useRef, useState } from "react"
import { intro } from "./content"
import { IntroIcon, SiteIcon, resolveIntroIcon } from "./icons"
import "./about.css"

const track = {
    id: "3qOuySPLpVyBXLuTNMgbRj",
    title: "On Hold (Jamie xx Remix)",
    artist: "The xx",
}

const dailyToolRows = [
    [
        { name: "Claude Code", icon: "claude.jpg" },
        { name: "Codex", icon: "codex.png" },
        { name: "Figma", icon: "figma.jpg" },
    ],
    [
        { name: "Cursor", icon: "cursor.png" },
        { name: "Spotify", icon: "spotify.jpg" },
        { name: "PowerPoint", icon: "powerpoint.jpg" },
    ],
]

export default function AboutDialog({ onClose }: { onClose: () => void }) {
    const dialog = useRef<HTMLDialogElement>(null)
    const [toolsPaused, setToolsPaused] = useState(false)

    useLayoutEffect(() => {
        const panel = dialog.current
        if (panel && !panel.open) panel.showModal()
    }, [])

    return <dialog ref={dialog} className="about-card" aria-labelledby="about-title"
        onClose={onClose} onClick={event => {
            if (event.target === event.currentTarget) event.currentTarget.close()
        }}>
        <div className="about-chrome">
            <button type="button" className="about-close" autoFocus aria-label="Close about" onClick={() => dialog.current?.close()}>
                <SiteIcon name="close" size={17} />
            </button>
        </div>
        <div className="about-content">
            <header className="about-heading">
                <h2 id="about-title">Hi, I’m Jaden.</h2>
                <p>Product designer at Rokt</p>
            </header>
            <div className="about-grid">
                <section className="about-tile about-profile" aria-label="My work at Rokt">
                    <img src="/avatar.png" alt="" width="88" height="88" />
                    <p>I work on commerce experiences, design systems, and tools that help teams move from an idea to something real.</p>
                </section>
                <section className="about-tile about-tools" aria-labelledby="about-tools-title">
                    <div className="about-tools-heading">
                        <h3 id="about-tools-title">Tools I use daily</h3>
                        <button className="about-tools-toggle" type="button"
                            aria-label={toolsPaused ? "Play tool slideshow" : "Pause tool slideshow"}
                            onClick={() => setToolsPaused(paused => !paused)}>
                            <SiteIcon name={toolsPaused ? "play" : "pause"} size={12} />
                        </button>
                    </div>
                    <div className="about-tools-rows" data-paused={toolsPaused}>
                        {dailyToolRows.map(row => <div className="about-tool-row" key={row[0].name}>
                            <div className="about-tool-strip">
                                {["original", "repeat"].map(copy => <ul key={copy} aria-hidden={copy === "repeat" || undefined}>
                                    {row.map(({ name, icon }) => <li key={name}>
                                        <img className="about-tool-mark" src={`/about-tools/${icon}`} alt="" width="32" height="32" />
                                        <span>{name}</span>
                                    </li>)}
                                </ul>)}
                            </div>
                        </div>)}
                    </div>
                </section>
                <section className="about-tile about-music" aria-labelledby="about-music-title">
                    <div className="about-music-heading">
                        <h3 id="about-music-title">Favorite track</h3>
                        <a href={`https://open.spotify.com/track/${track.id}`} target="_blank" rel="noreferrer"
                            aria-label={`Open ${track.title} by ${track.artist} on Spotify (opens in a new tab)`}>
                            Spotify <SiteIcon name="external" size={11} />
                        </a>
                    </div>
                    <iframe className="about-player" title={`Spotify player for ${track.title} by ${track.artist}`}
                        src={`https://open.spotify.com/embed/track/${track.id}`} width="100%" height="152" loading="lazy"
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" />
                    <p className="about-track-name">{track.title} <span>· {track.artist}</span></p>
                </section>
                <section className="about-tile about-contact" aria-labelledby="about-contact-title">
                    <h3 id="about-contact-title">Get in touch</h3>
                    <ul>{intro.links.map(link => <li key={link.label}>
                        <a href={link.url}><IntroIcon name={resolveIntroIcon(link.label, link.url)} size={15} filled />{link.label}</a>
                    </li>)}</ul>
                </section>
            </div>
        </div>
    </dialog>
}
