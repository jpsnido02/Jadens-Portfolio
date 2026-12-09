import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react"
import { bySlug } from "./caseStudies"
import AgentCaseStudy, { agentStudyChapters } from "./AgentCaseStudy"
import { visibleProjects, projectLabels, nextProjectSlug, projectSlug, isProjectLocked } from "./portfolioCatalog"
import ProjectCover from "./ProjectCover"
import ProjectEvidence from "./ProjectEvidence"
import StudyNavigation from "./StudyNavigation"
import StudyCredits from "./StudyCredits"
import PantryEditorial from "./PantryEditorial"
import { SiteIcon } from "./icons"
import { useTheme } from "./useTheme"
import { useStudyScrollReveal } from "./useStudyScrollReveal"
import type { Palette, ThemeName } from "./theme"
import "./case-study-editorial.css"

export default function CaseStudyPage({ slug, embedded = false, appearance, playing = true }: { slug: string; embedded?: boolean; playing?: boolean; appearance?: { theme: ThemeName; palette: Palette } }) {
    const ownTheme = useTheme()
    const { theme, palette } = appearance ?? ownTheme
    const [motion, setMotion] = useState(true)
    const [enlargedMotion, setEnlargedMotion] = useState(true)
    const [expanded, setExpanded] = useState<string | null>(null)
    const dialog = useRef<HTMLDialogElement>(null)
    const column = useRef<HTMLDivElement>(null)
    const study = bySlug(slug)
    const project = visibleProjects.find(item => projectSlug(item.link) === slug)
    const active = playing && motion
    useStudyScrollReveal(column, slug)
    useEffect(() => { if (expanded && dialog.current && !dialog.current.open) dialog.current.showModal() }, [expanded])
    useEffect(() => { setExpanded(null); dialog.current?.close() }, [slug])
    const style = {"--study-bg":palette.background,"--study-ink":palette.text,"--study-muted":palette.textMuted,"--study-line":theme === "dark" ? "#383838" : "#e3e3e3","--study-surface":theme === "dark" ? "#1c1c1c" : "#f6f6f5"} as CSSProperties
    const isDesignAgents = slug === "agent-design-operations"
    const chapters = useMemo(() => {
        if (isDesignAgents) return agentStudyChapters
        const labels: Record<string,string> = {"Design decision":"Design","The design decision":"Design","Finding a recipe":"Recipes","Reading the map":"Structure","Motion design":"Motion"}
        return [{id:`${slug}-opening`,label:slug === "pantry-notes" ? "Designs" : "Preview"},{id:`${slug}-overview`,label:"Overview"},
            ...(study?.blocks.flatMap((block,index) => block.kind === "section" ? [{id:`${slug}-section-${index}`,label:labels[block.label] ?? block.label.replace(/^The /i, "").split(" ")[0].replace(/^./, letter => letter.toUpperCase())}] : []) ?? []),
            ...(study?.blocks.some(block => block.kind === "takeaway") ? [{id:`${slug}-reflection`,label:"Reflection"}] : [])]
    }, [slug, study, isDesignAgents])
    if (!study || !project) return <main className="study-page" style={style}><a href="../../">Back to all work</a><h1>This project is not currently featured.</h1></main>
    if (isProjectLocked(slug)) return <main className="study-page" style={style}>
        <a href="../../">Back to all work</a>
        <header className="study-masthead">
            <h1>{study.title}</h1>
            {project.tags?.map(tag => <span className="study-tag" key={tag}>{tag}</span>)}
            <p className="study-summary"><SiteIcon name="lock" size={14} /> This case study is unavailable.</p>
        </header>
    </main>
    const type = study.shape === "Iteration" ? "experiment" : study.shape === "System" ? "system" : "showcase"
    const abstract = study.blocks.find(block => block.kind === "abstract")
    const reflection = study.blocks.find(block => block.kind === "takeaway")
    const nextSlug = nextProjectSlug(slug)
    const next = slug === "uber-ads" ? undefined : bySlug(nextSlug)
    const isPantry = slug === "pantry-notes"
    const preview = <figure id={`${slug}-${isPantry ? "demo" : "opening"}`} className="study-opening" data-study-reveal="media" aria-label={project.description}><div className="study-hero reader-hero"><ProjectCover project={project} index={visibleProjects.indexOf(project)} live={active} interactive={slug === "kalshi-dynamic-ads"}/><button type="button" className="study-expand" aria-label="Expand preview" aria-haspopup="dialog" onClick={() => setExpanded("project")}><SiteIcon name="expand" size={18}/></button></div></figure>
    return <main className={`study-page study-page--${type}${!embedded ? " study-page--standalone" : ""}${isPantry ? " study-page--pantry" : ""}`} data-project={slug} data-appearance={theme} style={style}>
        <StudyNavigation chapters={chapters}/>
        <div className="study-column" ref={column} data-study-motion={active || undefined}>
            {!embedded && <div className="study-controls"><a href="../../" aria-label="Back to all work"><SiteIcon name="close" size={20}/></a><div><button onClick={() => setMotion(value => !value)} aria-label={motion ? "Pause animations" : "Play animations"}><SiteIcon name={motion ? "pause" : "play"}/></button><button onClick={ownTheme.toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}><SiteIcon name={theme === "dark" ? "sun" : "moon"}/></button></div></div>}
            {isPantry ? <PantryEditorial playing={active}/> : preview}
            <header id={`${slug}-overview`} className="study-masthead"><h1 data-study-reveal="text">{study.title}</h1><StudyCredits study={study}/>{!["macys-bag-page", "uber-ads", "agent-design-operations"].includes(slug) && <p className="study-summary" data-study-reveal="paragraph">{study.result ?? study.preview}</p>}</header>
            {abstract?.kind === "abstract" && <p className="study-abstract" data-study-reveal="paragraph">{abstract.text}</p>}
            {isDesignAgents ? <AgentCaseStudy playing={active}/> : <div className="study-story">{study.blocks.map((block,index) => {
                if (block.kind === "abstract") return null
                if (block.kind === "section") return <div key={index}>
                    <section id={`${slug}-section-${index}`} className={`study-section${block.visual ? " study-section--visual" : ""}`} data-study-stagger>
                        <div className="study-section-heading" data-study-stagger>
                            <h2 data-study-reveal="text">{block.thesis ?? block.label}</h2>
                            {block.visual && block.body && <p data-study-reveal="paragraph">{block.body}</p>}
                        </div>
                        {block.visual
                            ? <figure className="study-inline-evidence" data-study-reveal="media"><ProjectEvidence name={block.visual}/></figure>
                            : block.body && <p data-study-reveal="paragraph">{block.body}</p>}
                    </section>
                    {isPantry && index === 1 && preview}
                </div>
                if (block.kind === "evidence") return <figure className="study-evidence" key={index} aria-label={block.caption} data-study-reveal="media"><ProjectEvidence name={block.name} playing={active}/></figure>
                if (block.kind === "takeaway") return null
                if (block.kind === "confidential") return <p key={index} className="study-disclosure" data-study-reveal="paragraph">{block.text}</p>
                if (block.kind === "figure" && block.src) return <figure className="study-evidence" key={index} aria-label={block.caption} data-study-reveal="media"><button className="study-image-button" type="button" onClick={() => setExpanded(block.src!)} aria-label={`Expand ${block.alt ?? "project image"}`}><img src={block.src} alt={block.alt ?? ""} loading="lazy"/></button></figure>
                return null
            })}</div>}
            {reflection?.kind === "takeaway" && <section id={`${slug}-reflection`} className="study-reflection" data-study-stagger><h2 data-study-reveal="text">{reflection.title.replace(/^Takeaway:\s*/i, "")}</h2><p data-study-reveal="paragraph">{reflection.body}</p></section>}
            {next && <a className="study-next" data-study-reveal="text" href={embedded ? `../${nextSlug}/` : `../${nextSlug}/`}><div><span>Next project</span><strong>{projectLabels[nextSlug] ?? next.title}</strong><p>{next.preview}</p></div><SiteIcon name="next" size={20}/></a>}
        </div>
        <dialog ref={dialog} className="study-lightbox" onClose={() => setExpanded(null)} aria-label="Expanded project preview"><div className="study-lightbox-toolbar">{expanded === "project" && <button type="button" className="study-lightbox-pause" onClick={() => setEnlargedMotion(value => !value)}><SiteIcon name={enlargedMotion ? "pause" : "play"} size={12}/>{enlargedMotion ? "Pause preview" : "Play preview"}</button>}<button className="study-lightbox-close" type="button" onClick={() => dialog.current?.close()} autoFocus><SiteIcon name="close" size={18}/> Close preview</button></div>{expanded === "project" ? <div className="study-lightbox-stage"><ProjectCover project={project} index={visibleProjects.indexOf(project)} live={active && enlargedMotion} interactive={slug === "kalshi-dynamic-ads"}/></div> : expanded && <img src={expanded} alt="Expanded project evidence"/>}</dialog>
    </main>
}
