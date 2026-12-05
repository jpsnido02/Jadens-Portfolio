import { Fragment, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react"
import { flushSync } from "react-dom"
import { intro, projects as workProjects } from "./content"
import { visibleProjects, projectBadges, isProjectLocked } from "./portfolioCatalog"
import { bySlug } from "./caseStudies"
import CaseStudyPage from "./CaseStudyPage"
import { GalleryCover } from "./ProjectCover"
import ProjectRailMark, { railProjectTitle } from "./ProjectRailMark"
import ClickWord from "./ClickWord"
import { IntroIcon, SiteIcon, resolveIntroIcon } from "./icons"
import { useTheme } from "./useTheme"
import { useVisibleProjectBadges } from "./useVisibleProjectBadges"
import "./gallery.css"

const projects = visibleProjects
const workCount = projects.filter(project => workProjects.includes(project)).length
const slugs = projects.map(p => p.link?.split("/").filter(Boolean).pop() ?? "")
function selectedFromURL() {
    const slug = new URLSearchParams(location.search).get("project")
    return slug && !isProjectLocked(slug) && bySlug(slug) ? slug : null
}
let transitionVersion = 0
let activeTransition: ViewTransition | undefined
function transition(update: () => void) {
    const version = ++transitionVersion
    activeTransition?.skipTransition()
    const commit = () => { if (version === transitionVersion) flushSync(update) }
    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        activeTransition = document.startViewTransition(commit)
    } else { activeTransition = undefined; commit() }
}
export default function App() {
    const { theme, palette, toggle } = useTheme()
    const [selected, setSelected] = useState<string | null>(selectedFromURL)
    const selectedRef = useRef(selected)
    const hasOpenedProject = useRef(Boolean(selected))
    const [motion, setMotion] = useState(true)
    const [navigationBusy, setNavigationBusy] = useState(false)
    const [about, setAbout] = useState(false)
    const [macysReplay, setMacysReplay] = useState(0)
    const gallery = useRef<HTMLDivElement>(null)
    useVisibleProjectBadges(gallery, Boolean(selected))
    const reader = useRef<HTMLDivElement>(null)
    const casePanel = useRef<HTMLElement>(null)
    const closeButton = useRef<HTMLButtonElement>(null)
    const opener = useRef<HTMLAnchorElement | null>(null)
    const galleryPosition = useRef(0)
    const previousSelected = useRef<string | null>(selected)
    const projectTiles = useRef(new Map<string, HTMLElement>())
    const select = (slug: string | null, push = true) => {
        if (slug === selectedRef.current || (slug && isProjectLocked(slug))) return
        if (!selectedRef.current) galleryPosition.current = gallery.current?.scrollTop ?? 0
        if (slug) hasOpenedProject.current = true
        selectedRef.current = slug
        if (slug && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
            ++transitionVersion
            activeTransition?.skipTransition()
            activeTransition = undefined
            flushSync(() => { setNavigationBusy(true); setSelected(slug) })
        } else transition(() => { setNavigationBusy(true); setSelected(slug) })
        if (push) {
            const url = new URL(location.href)
            url.hash = ""
            if (slug) url.searchParams.set("project", slug)
            else url.searchParams.delete("project")
            history.pushState({ portfolio: true }, "", url)
        }
    }
    useEffect(() => {
        const pop = () => {
            const next = selectedFromURL()
            if (!selectedRef.current && next) galleryPosition.current = gallery.current?.scrollTop ?? 0
            if (next) hasOpenedProject.current = true
            selectedRef.current = next
            transition(() => { setNavigationBusy(true); setSelected(next) })
        }
        window.addEventListener("popstate", pop)
        return () => window.removeEventListener("popstate", pop)
    }, [])
    useLayoutEffect(() => {
        document.title = selected ? `${bySlug(selected)?.title} — Jaden Snyder` : "Jaden Snyder"
        reader.current?.scrollTo(0, 0)
        if (selected) {
            const panel = casePanel.current
            if (panel && selected !== previousSelected.current && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
                const timing = getComputedStyle(panel)
                const duration = timing.getPropertyValue("--project-transition-duration").trim()
                panel.getAnimations().forEach(animation => animation.cancel())
                panel.animate([
                    { transform: "scale(.88)", opacity: .35 },
                    { transform: "scale(1)", opacity: 1 }
                ], {
                    duration:parseFloat(duration) * (duration.endsWith("ms") ? 1 : 1000),
                    easing:timing.getPropertyValue("--project-transition-ease").trim()
                })
            }
            if (!previousSelected.current) gallery.current?.scrollTo({ top: 0, behavior: "instant" })
            closeButton.current?.focus({ preventScroll: true })
        }
        else {
            gallery.current?.scrollTo({ top: galleryPosition.current, behavior: "instant" })
            opener.current?.focus({ preventScroll: true })
        }
        previousSelected.current = selected
    }, [selected])
    useEffect(() => {
        if (!navigationBusy) return
        let cancelled = false
        const completion = activeTransition?.finished ?? casePanel.current?.getAnimations()[0]?.finished
        if (completion) void completion.catch(() => {}).then(() => { if (!cancelled) setNavigationBusy(false) })
        else setNavigationBusy(false)
        return () => { cancelled = true }
    }, [selected, navigationBusy])
    useEffect(() => {
        if (!selected) return
        const rail = gallery.current
        const tile = projectTiles.current.get(selected)
        if (!rail || !tile) return
        const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches
        let cancelled = false
        let timer = 0
        let frame = 0
        const stop = () => { cancelled = true; window.clearTimeout(timer); cancelAnimationFrame(frame) }
        const align = () => {
            if (cancelled || rail.clientWidth === 0) return
            const railBox = rail.getBoundingClientRect()
            const tileBox = tile.getBoundingClientRect()
            const target = Math.max(0, Math.min(rail.scrollHeight - rail.clientHeight,
                rail.scrollTop + tileBox.top - railBox.top - (rail.clientHeight - tileBox.height) / 2))
            if (reduced) { rail.scrollTop = target; return }
            const from = rail.scrollTop
            const started = performance.now()
            const tick = (now: number) => {
                if (cancelled) return
                const progress = Math.min(1, (now - started) / 560)
                const eased = progress < .5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2
                rail.scrollTop = from + (target - from) * eased
                if (progress < 1) frame = requestAnimationFrame(tick)
            }
            frame = requestAnimationFrame(tick)
        }
        rail.addEventListener("wheel", stop, { passive: true })
        rail.addEventListener("touchstart", stop, { passive: true })
        const settled = reduced ? Promise.resolve() : activeTransition?.finished.catch(() => {}) ?? new Promise<void>(resolve => { timer = window.setTimeout(resolve, 700) })
        void settled.then(() => {
            if (!cancelled) timer = window.setTimeout(align, reduced ? 0 : 120)
        })
        return () => { stop(); rail.removeEventListener("wheel", stop); rail.removeEventListener("touchstart", stop) }
    }, [selected])
    useEffect(() => {
        const key = (event: KeyboardEvent) => {
            if (event.key === "Escape" && !document.querySelector("dialog[open]")) { if (about) setAbout(false); else if (selected) select(null) }
        }
        window.addEventListener("keydown", key)
        return () => window.removeEventListener("keydown", key)
    })
    const open = (event: MouseEvent<HTMLAnchorElement>, slug: string) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
        event.preventDefault()
        opener.current = event.currentTarget
        select(slug)
    }
    const style = { "--reader-rail": theme === "dark" ? "#202020" : "#f2f2f2", "--gallery-bg": theme === "dark" ? "#111111" : "#ffffff", "--gallery-ink": theme === "dark" ? "#ffffff" : "#171717", "--gallery-muted": theme === "dark" ? "#b5b5b5" : "#707070", "--gallery-line": theme === "dark" ? "#353535" : "#e5e5e5", "--gallery-surface": theme === "dark" ? "#1a1a1a" : "#ffffff" } as CSSProperties
    return <div className={`portfolio ${selected ? "is-reading" : ""} ${hasOpenedProject.current ? "has-opened-project" : ""} ${!motion ? "motion-paused" : ""}`} style={style} data-theme={theme}>
        <div ref={gallery} className="gallery-scroll" inert={about} aria-label={selected ? "Choose another project" : "Portfolio"}>
            <header className="gallery-header">
                <a className="wordmark" href="./" aria-label="Jaden Snyder home"><img src="/favicon.svg" alt="" width="42" height="42" /></a>
                <nav aria-label="Main navigation"><button onClick={() => setAbout(true)}>About</button><a href={intro.links.find(l => l.label === "Resume")?.url} target="_blank" rel="noreferrer">Resume</a><a className="contact-link" href="mailto:jadenpsnyder02@gmail.com"><span>Let’s talk</span><SiteIcon name="external" size={13} /></a></nav>
            </header>
            <section className="gallery-intro">
                <p className="intro-greeting"><img src="/avatar.png" alt="" width="42" height="42" /> Hi, I’m Jaden</p>
                <h1>I create designs that{" "}<ClickWord /></h1>
                <div className="intro-details">
                    <p className="intro-description">A <strong>product designer</strong> fluent in working across every step of the product lifecycle. From ideation to prototype to code.</p>
                    <p className="building-status"><span className="current-work-dot" aria-hidden="true"/><span>Currently building<span className="current-work-detail"> AI systems for advertisements</span> at Rokt</span></p>
                </div>
            </section>
            <div className="project-grid">
                {projects.map((project, index) => {
                    const external = project.link?.startsWith("https://")
                    const locked = isProjectLocked(slugs[index])
                    const Tile = locked ? "article" : "a"
                    return <Fragment key={project.title}>{index === workCount && <hr className="project-group-divider" />}<Tile ref={(element: HTMLElement | null) => { if (element) projectTiles.current.set(slugs[index], element); else projectTiles.current.delete(slugs[index]) }} data-project={slugs[index]} href={locked ? undefined : external ? project.link : `?project=${slugs[index]}`} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className={`project-tile${locked ? " project-tile--locked" : ""}${selected === slugs[index] ? " is-selected" : ""}`} onClick={locked || external ? undefined : event => open(event as MouseEvent<HTMLAnchorElement>, slugs[index])} onPointerEnter={project.component === "macys-bag" ? () => setMacysReplay(value => value + 1) : undefined} onFocus={project.component === "macys-bag" ? () => setMacysReplay(value => value + 1) : undefined} aria-current={selected === slugs[index] ? "page" : undefined} aria-label={`${project.title}${project.link?.startsWith("https://") ? ", explore Rokt Catalog (opens in a new tab)" : ""}${locked ? ", case study unavailable" : project.comingSoon ? ", case study in progress" : ""}`} style={{ "--tile-index": index } as CSSProperties}>
                    <div className="project-tile-snapshot" style={{ viewTransitionName: `project-${index}`, viewTransitionClass: "project-card" } as CSSProperties}>
                    <div className="tile-visual gallery-preview" hidden={Boolean(selected)}><GalleryCover project={project} index={Math.max(0, workProjects.indexOf(project))} live={motion && !selected && !navigationBusy} replayKey={project.component === "macys-bag" ? macysReplay : 0} /><div className="project-badges"><span className="project-badge">{projectBadges[slugs[index]]?.brand ?? project.title}</span><span className="project-badge">{projectBadges[slugs[index]]?.description ?? project.category}</span></div></div>
                    {locked && <span className="project-lock" aria-hidden="true"><SiteIcon name="lock" size={14} /></span>}
                    {selected && <div className="tile-visual rail-mark" title={project.title}>
                        <ProjectRailMark slug={slugs[index]} title={project.title} />
                        {selected === slugs[index] && <span className="rail-selected-name" aria-hidden="true">
                            {railProjectTitle[slugs[index]] ?? project.title}
                        </span>}
                    </div>}
                    </div>
                </Tile></Fragment>})}
            </div>
            <footer className="gallery-footer"><div className="footer-links">{intro.links.map(link => <a key={link.label} href={link.url} target={link.url.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer">{link.label}</a>)}<button onClick={toggle}>{theme === "dark" ? "Light" : "Dark"} mode <SiteIcon name={theme === "dark" ? "sun" : "moon"} size={13} /></button></div><p>Made with vibe and love · Copyright Jaden Snyder 2026</p></footer>
        </div>
        {selected && <button ref={closeButton} className="project-close" onClick={() => select(null)} aria-label="Close project and return to all work" inert={about}><SiteIcon name="close" size={21} /></button>}
        {selected && <div className="reader-controls" inert={about} aria-label="Preview controls"><button onClick={() => setMotion(!motion)} aria-label={motion ? "Pause animations" : "Play animations"} aria-pressed={!motion}><SiteIcon name={motion ? "pause" : "play"} size={14}/></button><button onClick={toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}><SiteIcon name={theme === "dark" ? "sun" : "moon"} size={16}/></button></div>}
        {selected && <section ref={casePanel} className="case-reader" style={{animation:"none",transformOrigin:"center center"}} inert={about} aria-label="Case study">
            <div className="reader-scroll" ref={reader} onClick={event => {
                const link = (event.target as HTMLElement).closest("a")
                const match = link?.getAttribute("href")?.match(/^\.\.\/([^/]+)\/$/)
                if (match && !isProjectLocked(match[1]) && bySlug(match[1]) && !event.metaKey && !event.ctrlKey) { event.preventDefault(); select(match[1]) }
            }}>
                <div key={selected} className="reader-content" style={{animation:"none"}}>
                    
                    <CaseStudyPage slug={selected} embedded playing={motion && !navigationBusy} appearance={{ theme, palette: { ...palette, background: theme === "dark" ? "#111111" : "#ffffff", text: theme === "dark" ? "#ffffff" : "#171717", textMuted: theme === "dark" ? "#b5b5b5" : "#707070", cardBorder: theme === "dark" ? "#353535" : "#e5e5e5", cardThumbBackground: theme === "dark" ? "#222222" : "#f5f5f5" } }} />
                </div>
            </div>
        </section>}
        {about && <div className="about-backdrop" onClick={() => setAbout(false)}><section className="about-card" role="dialog" aria-modal="true" aria-labelledby="about-title" onKeyDown={event => {
            if (event.key !== "Tab") return
            const controls = event.currentTarget.querySelectorAll<HTMLElement>("button, a[href]")
            const first = controls[0], last = controls[controls.length - 1]
            if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
            else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
        }} onClick={e => e.stopPropagation()}><button autoFocus onClick={() => setAbout(false)} aria-label="Close about"><SiteIcon name="close" size={16} /></button><p className="eyebrow">A LITTLE ABOUT ME</p><h2 id="about-title">Hi, I’m Jaden.</h2><p>I’m a product designer at Rokt working on commerce experiences, design systems, and tools that help teams move from an idea to something real.</p><p>I like getting hands-on: researching, prototyping, coding, testing, and finding the details that make an experience click.</p><div>{intro.links.map(link => <a key={link.label} href={link.url}><IntroIcon size={15} name={resolveIntroIcon(link.label, link.url)} /> {link.label}</a>)}</div></section></div>}
    </div>
}
