import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react"
import { BEATS, ENTRANCES, MOTION_CURVES } from "./AgentOperationsMotion"
import IPhoneBezel from "./IPhoneFrame"
import "./agent-case-study.css"
import { SiteIcon } from "./icons"

export const agentAsset = (file: string) => `/projects/design-agents/ui/${file}`

const mockStatuses = {
    "Idea": "idea", "Failed check": "failed", "Flagged by AM": "flagged",
    "Old version": "old", "Waiting on AM": "waiting", "Building": "building", "Passed": "passed",
} as const
type MockStatus = keyof typeof mockStatuses
type MockRow = { name: string; am: string; v: string; status: MockStatus; thumb?: string }

const rows: MockRow[] = [
    { name: "Disney+ on Ticketmaster", am: "Sam Taylor", v: "0.8.5", status: "Idea" },
    { name: "Capital One Shopping on eBay", am: "Nina Patel", v: "0.8.3", status: "Failed check", thumb: "ebay-thumb.png" },
    { name: "Fabletics on Ticketmaster", am: "Sheryl Ding", v: "0.8.4", status: "Flagged by AM", thumb: "fabletics-thumb.png" },
    { name: "Disney+ on Hilton", am: "Thomas Bugas-McWeeney", v: "0.8.2", status: "Old version", thumb: "hilton-thumb.png" },
    { name: "Target Circle 360 on Target", am: "Maya Chen", v: "0.8.5", status: "Waiting on AM" },
    { name: "HelloFresh on Eventbrite", am: "Owen Brooks", v: "0.8.5", status: "Building" },
    { name: "STARZ on Fanatics", am: "Elena Park", v: "0.8.5", status: "Passed", thumb: "fanatics-thumb.png" },
    { name: "Pinterest on Best Buy", am: "Nina Patel", v: "0.8.5", status: "Passed", thumb: "bestbuy-thumb.png" },
    { name: "Free shipping on Depop", am: "Sydney Gee", v: "0.8.5", status: "Passed", thumb: "depop-thumb.png" },
    { name: "Branded layout on Macy’s", am: "Paul Cohen", v: "0.8.5", status: "Passed", thumb: "macys-thumb.png" },
    { name: "St. Jude on Cinemark", am: "Maya Chen", v: "0.8.5", status: "Passed", thumb: "cinemark-thumb.png" },
]
const disneyMock = rows[0]
const buildingPosition = rows.findIndex(mock => mock.status === "Building") - 1
const rowsWhileBuilding = [
    ...rows.slice(1, buildingPosition + 1),
    disneyMock,
    ...rows.slice(buildingPosition + 1),
]

export function MockStatusLabel({ status }: { status: MockStatus }) {
    return <span className="agent-status-label" data-tone={mockStatuses[status]}>{status}</span>
}

export function OfferDevice({ annotationPrefix }: { annotationPrefix: string }) {
    const callout = (key: string, number: number) => ({
        id: `${annotationPrefix}-${key}`, tabIndex: -1, "data-issue-target": number,
    })
    const marker = (key: string, number: number) => <a className="agent-issue-badge agent-issue-pin"
        href={`#${annotationPrefix}-${key}`} aria-labelledby={`${annotationPrefix}-${key}-label`}>{number}</a>
    return <div className="agent-device">
        <div className="agent-device-screen">
            <div className="agent-phone-status"><b>9:41</b><SiteIcon name="activity" size={9}/></div>
            <div className="agent-phone-address"><SiteIcon name="lock" size={7}/>ticketmaster.com</div>
            <div className="agent-phone-partner"><b aria-label="Ticketmaster">t</b></div>
            <div className="agent-phone-confirmation">
                <strong>Your ticket purchase is confirmed</strong>
                <span>Order details</span>
                <span>Payment information</span>
            </div>
            <div className="agent-phone-dim" aria-hidden="true"/>
            <div className="agent-phone-sheet">
                <span className="agent-phone-close" aria-hidden="true">×</span>
                <small>123456789</small>
                <strong {...callout("greeting", 1)}>Thank you for your purchase!{marker("greeting", 1)}</strong>
                <div className="agent-generic-disney" {...callout("logo", 2)}>Disney+{marker("logo", 2)}</div>
                <p {...callout("copy", 3)}><b>Get Disney+ and Hulu for $4.99/mo.</b>{marker("copy", 3)}</p>
                <p>Stream new movies, series and Originals. Cancel anytime.</p>
                <div className="agent-phone-cta" {...callout("actions", 4)}><b>Start streaming</b><span>No thanks</span>{marker("actions", 4)}</div>
                <div className="agent-phone-disclosure" {...callout("disclosure", 5)}>Sponsored Ad{marker("disclosure", 5)}</div>
            </div>
            <div className="agent-phone-toolbar" aria-hidden="true"><span>‹</span><span>›</span><SiteIcon name="external" size={9}/><span>···</span></div>
        </div>
        <IPhoneBezel/>
    </div>
}

function BoardIcon({ name }: { name: string }) {
    return <img src={agentAsset(`board/${name}.svg`)} alt=""/>
}

function BoardBrowserBar() {
    return <div className="agent-browser-bar" aria-hidden="true" style={boardEntries.chrome} data-board-entry="chrome">
        <div className="agent-browser-leading">
            <span className="agent-browser-lights"><i/><i/><i/></span>
            <span className="agent-browser-sidebar"><BoardIcon name="sidebar-leading"/><BoardIcon name="chevron-down"/></span>
            <BoardIcon name="chevron-left"/><BoardIcon name="chevron-right"/>
        </div>
        <div className="agent-browser-center"><BoardIcon name="shield-lefthalf-filled"/><div className="agent-browser-address">
            <span><BoardIcon name="lock-fille"/>rokt.com/mockupbuilder</span><BoardIcon name="arrow-clockwise"/>
        </div></div>
        <div className="agent-browser-trailing"><BoardIcon name="square-and-arrow-up"/><BoardIcon name="plus"/><BoardIcon name="square-grid2-x2"/></div>
    </div>
}

function DisneyMock({ revised = false }: { revised?: boolean }) {
    return <div className="agent-board-phone">
        <img src={agentAsset("board/disney-ticketmaster-hero.png")} width="365" height="720"
            alt={revised ? "Disney+ offer in the Text format on Ticketmaster" : "Disney+ offer in the Hero Text format on Ticketmaster"}/>
        {revised && <div className="agent-board-text-creative">
            <img src={agentAsset("disney-plus.png")} alt="Disney+"/>
            <p><strong>Get Disney+ for $4.99/month for 12 months</strong><br/>Stream new movies, series and Originals. Cancel anytime.</p>
        </div>}
    </div>
}

function RowPreview({ mock, status, revised, reveal }: { mock: MockRow; status: MockStatus; revised: boolean; reveal: boolean }) {
    if (mock === disneyMock && status !== "Building") {
        return <div className="agent-row-asset" data-reveal-mock={reveal || undefined}><DisneyMock revised={revised}/></div>
    }
    if (mock.thumb) return <img className="agent-row-asset" src={agentAsset(mock.thumb)} alt=""/>
    const building = status === "Building"
    return <span className="agent-row-asset agent-row-placeholder" data-loading={building || undefined}>
        <BoardIcon name={building ? "icon9" : "icon8"}/>
    </span>
}

const filters = ["This week", "All types", "All partners", "All surfaces", "Live and ideas", "All AMs"]
const navigation = [
    ["Queue", "icon", "5"], ["All mocks", "icon1", "38"], ["Rules", "icon2", "2"],
    ["Partners", "icon3"], ["Advertisers", "tb-icon-tag"], ["Versions", "icon4"],
]
const detailLinks = [["Result page", "icon12"], ["Drive folder", "icon13"], ["Chat with Sam", "icon14"]]
const beatDuration = (beat: keyof typeof BEATS) => BEATS[beat][1] - BEATS[beat][0]
const pointerTravel = beatDuration("approveHover")
const pressDuration = 280
const clickDuration = pointerTravel + pressDuration + 100
const promotionDuration = beatDuration("firstFocus")
const previewDuration = 5200

const feedback = "Ticketmaster doesn’t run Hero Text yet. Rebuild this as Text using the Disney+ logo, then let Sam know."
const agentReply = "I rebuilt the mock in Text with the Disney+ logo. It passed its checks, and I let Sam know in Chat."

function typingSchedule(message: string, characterDuration: number) {
    const characters = Array.from(message)
    let duration = 0
    const timestamps = characters.map(character => {
        duration += /[.,!?]/.test(character) ? 128 : character === " " ? 32 : characterDuration
        return duration
    })
    return { message, characters, timestamps, duration }
}

function revealText(schedule: ReturnType<typeof typingSchedule>, elapsed: number) {
    const nextCharacter = schedule.timestamps.findIndex(timestamp => timestamp > elapsed)
    return nextCharacter < 0 ? schedule.message : schedule.characters.slice(0, nextCharacter).join("")
}

const requestTyping = typingSchedule(feedback, 56)
const replyTyping = typingSchedule(agentReply, 43)
const beats = [
    { phase: "entrance", duration: 1350, label: "Load the mock queue" },
    { phase: "queue", duration: promotionDuration + beatDuration("focusHold"), label: "Disney+ is building" },
    { phase: "promote", duration: promotionDuration + 80, label: "Disney+ moves to the top of the queue" },
    { phase: "idea", duration: 750, label: "The Disney+ mock is ready to review" },
    { phase: "select", duration: clickDuration, label: "Open Disney+ on Ticketmaster" },
    { phase: "drawer-open", duration: beatDuration("buildingLanding") + beatDuration("focusHold"), label: "Open the approval drawer" },
    { phase: "inspect", duration: beatDuration("readingHold") / 2, label: "Inspect the submitted mock" },
    { phase: "checks-press", duration: pointerTravel + pressDuration, label: "Open the checks" },
    { phase: "checks", duration: beatDuration("readingHold") / 2, label: "Check which format Ticketmaster supports" },
    { phase: "compose-focus", duration: beatDuration("firstFocus"), label: "Focus the revision composer" },
    { phase: "compose", duration: requestTyping.duration + 500, label: "Ask the agent to use the Text format" },
    { phase: "send", duration: clickDuration, label: "Send the change request" },
    { phase: "working", duration: beatDuration("build"), label: "The agent is thinking" },
    { phase: "reply", duration: replyTyping.duration, label: "The agent is replying" },
    { phase: "revised", duration: 2600, label: "Read the agent’s reply" },
    { phase: "expand-focus", duration: beatDuration("firstFocus"), label: "Find the revised mock" },
    { phase: "expand", duration: clickDuration, label: "Open the revised preview" },
    { phase: "preview-wide", duration: beatDuration("pullback"), label: "Open the revised preview" },
    { phase: "preview-enter", duration: beatDuration("modalEnter"), label: "Verify the logo-only revision" },
    { phase: "preview", duration: previewDuration - beatDuration("modalEnter"), label: "Verify the logo-only revision" },
    { phase: "preview-close", duration: beatDuration("modalExit"), label: "Close the revised preview" },
    { phase: "ready-to-approve", duration: 1000, label: "Ready to approve the revised mock" },
    { phase: "approve", duration: clickDuration, label: "Approve the revised mock" },
    { phase: "approved", duration: 2600, label: "Approved · Sam receives the revised mock" },
    { phase: "complete", duration: 0, label: "Approved · Sam receives the revised mock" },
] as const
const timeline = beats.map((beat, index) => ({
    ...beat, start: beats.slice(0, index).reduce((time, item) => time + item.duration, 0),
}))
const lastBeat = timeline[timeline.length - 1]
const loopDuration = lastBeat.start + 1200
type ReviewPhase = typeof beats[number]["phase"]
type ReviewFrame = { phase: ReviewPhase; draft: string; reply: string }

const focusTargets: Partial<Record<ReviewPhase, string>> = {
    inspect: ".agent-monitor-preview",
    "checks-press": ".agent-inspector-heading",
    checks: ".agent-inspector-heading",
    "compose-focus": ".agent-revision-thread h4",
    compose: ".agent-revision-thread h4",
    send: ".agent-revision-thread h4",
    working: ".agent-revision-thread h4",
    reply: ".agent-revision-thread h4",
    revised: ".agent-revision-thread h4",
    "expand-focus": ".agent-monitor-preview",
    expand: ".agent-monitor-preview",
}

const boardMotion = {
    "--board-enter": `cubic-bezier(${MOTION_CURVES.enter.join(",")})`,
    "--board-modal": `cubic-bezier(${MOTION_CURVES.modal.join(",")})`,
    "--board-drawer-enter": `${beatDuration("buildingLanding")}ms`,
    "--board-modal-enter": `${beatDuration("modalEnter")}ms`,
    "--board-modal-exit": `${beatDuration("modalExit")}ms`,
    "--board-press": `${pressDuration}ms`,
    "--board-contact": `${beatDuration("reviewPress")}ms`,
    "--board-travel": `${pointerTravel}ms`,
    "--board-carry": `cubic-bezier(${MOTION_CURVES.carry.join(",")})`,
    "--board-move": `cubic-bezier(${MOTION_CURVES.move.join(",")})`,
    "--board-promotion": `${promotionDuration}ms`,
    "--board-building-position": buildingPosition,
} as CSSProperties

function boardEntry(delay: number, duration: number, offset: number, fade = 270) {
    return {
        "--board-entry-delay": `${delay}ms`,
        "--board-entry-duration": `${duration}ms`,
        "--board-entry-offset": `${offset}px`,
        "--board-entry-fade": `${fade}ms`,
    } as CSSProperties
}

const boardEntries = {
    chrome: boardEntry(0, 0, 0, 160),
    side: boardEntry(130, ENTRANCES.side.duration, ENTRANCES.side.y),
    heading: boardEntry(255, ENTRANCES.controls.duration, ENTRANCES.controls.y),
    filters: boardEntry(385, 460, 14),
    columns: boardEntry(635, 360, 10),
    rows: boardEntry(765, 520, 24),
}

function pressCue(active: boolean) {
    return {
        "data-review-cue": active || undefined,
        "data-board-press": active || undefined,
    }
}

export function MockMonitor({ walkthrough, paused = false, reduced = false }: { walkthrough?: ReviewFrame; paused?: boolean; reduced?: boolean } = {}) {
    const frame = useRef<HTMLDivElement>(null)
    const canvas = useRef<HTMLDivElement>(null)
    const viewport = useRef<HTMLDivElement>(null)
    const scene = useRef<HTMLDivElement>(null)
    const cursor = useRef<HTMLSpanElement>(null)
    const camera = useRef<Animation>(null)
    const phase = walkthrough?.phase
    const startingQueue = phase === "entrance" || phase === "queue"
    const promoting = phase === "promote"
    const building = startingQueue || promoting
    const open = !building && phase !== "idea" && phase !== "select"
    const queue = startingQueue ? rowsWhileBuilding : rows
    const approved = phase === "approved" || phase === "complete"
    const compactThread = phase === "preview" || phase === "preview-close" || phase === "ready-to-approve" || phase === "approve" || approved
    const revised = compactThread || phase === "revised" || phase === "expand-focus" || phase === "expand" || phase === "preview-wide" || phase === "preview-enter"

    useLayoutEffect(() => {
        const holder = frame.current
        const artboard = canvas.current
        if (!holder || !artboard) return
        const fit = () => { artboard.style.transform = `scale(${holder.clientWidth / artboard.offsetWidth})` }
        fit()
        const observer = new ResizeObserver(fit)
        observer.observe(holder)
        return () => observer.disconnect()
    }, [])

    useLayoutEffect(() => {
        const browser = scene.current
        const frame = viewport.current
        if (!phase || !browser || !frame) return

        // Convert screen coordinates back into the browser scene's unscaled coordinates.
        const bounds = browser.getBoundingClientRect()
        const scale = bounds.width / browser.offsetWidth
        if (!scale) return
        const cue = browser.querySelector("[data-review-cue]")
        if (cue && cursor.current) {
            const box = cue.getBoundingClientRect()
            const x = (box.left + box.width / 2 - bounds.left) / scale
            const y = (box.top + box.height / 2 - bounds.top) / scale
            cursor.current.style.transform = `translate(${x}px,${y}px)`
        }

        const selector = focusTargets[phase]
        const target = selector && !reduced ? browser.querySelector(selector) : null
        let transform = "translate(0px, 0px) scale(1)"
        if (target) {
            const box = target.getBoundingClientRect()
            const drawer = target.closest(".agent-monitor-detail")!.getBoundingClientRect()
            const messaging = selector === ".agent-revision-thread h4"
            const zoom = messaging ? 2.12 : 1.92
            const x = messaging
                ? frame.clientWidth / 2 - (drawer.left + drawer.width / 2 - bounds.left) / scale * zoom
                : frame.clientWidth - 48 - (drawer.right - bounds.left) / scale * zoom
            const y = Math.min(0, frame.clientHeight * (messaging ? .22 : .53) - (box.top + box.height / 2 - bounds.top) / scale * zoom)
            transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) scale(${zoom})`
        }

        if (browser.style.transform === transform) return
        const current = getComputedStyle(browser).transform
        camera.current?.cancel()
        browser.style.transform = transform
        camera.current = reduced ? null : browser.animate(
            [{ transform: current }, { transform }],
            { duration: beatDuration(target ? "firstFocus" : "pullback"), easing: `cubic-bezier(${MOTION_CURVES.move.join(",")})` },
        )
    }, [phase, reduced])

    useLayoutEffect(() => {
        const motion = camera.current
        if (motion?.playState === "finished") return
        if (paused) motion?.pause()
        else motion?.play()
    }, [phase, paused, reduced])

    useLayoutEffect(() => () => camera.current?.cancel(), [])

    return <div className={`agent-monitor-frame${walkthrough ? " agent-monitor-frame--walkthrough" : ""}`} ref={frame} style={boardMotion}>
        <div className="agent-monitor-artboard" ref={canvas}>
            <div className="agent-monitor">
                <div className="agent-monitor-viewport" ref={viewport}>
                    <div className="agent-monitor-scene" ref={scene}>
                        <BoardBrowserBar/>
                        <div className="agent-monitor-body">
                            <aside className="agent-monitor-rail" aria-label="Dashboard navigation shown" style={boardEntries.side} data-board-entry>
                                <strong>Rokt Design Agent</strong>
                                {navigation.map(([label, icon, count]) => <span key={label} className={label === "Queue" ? "agent-rail-current" : undefined}>
                                    <BoardIcon name={icon}/>{label}{count && <small>{count}</small>}
                                </span>)}
                            </aside>
                            <div className="agent-monitor-queue">
                                <div className="agent-queue-title" style={boardEntries.heading} data-board-entry>
                                    <h3>Queue</h3><span className="agent-sync">Synced 2 min ago</span>
                                    <span className="agent-search"><BoardIcon name="icon5"/>Search mocks</span>
                                </div>
                                <div className="agent-queue-filters" style={boardEntries.filters} data-board-entry>{filters.map((label, index) => <span key={label}>
                                    {label}<BoardIcon name={index === 0 ? "icon6" : "icon7"}/>
                                </span>)}</div>
                                <div className="agent-table-head" style={boardEntries.columns} data-board-entry aria-hidden="true"><span>Mock</span><span>Status</span><span>AM</span><span>Version</span></div>
                                <ul className="agent-mock-list" style={boardEntries.rows} data-board-entry aria-label="Mock queue">
                                    {queue.map((mock, index) => {
                                        const featured = mock === disneyMock
                                        const status = featured && building ? "Building" : mock.status
                                        const movement = promoting && index <= buildingPosition
                                            ? featured ? "promoted" : "displaced"
                                            : undefined
                                        return <li key={mock.name} className="agent-mock-row" data-queue-rise={movement}
                                            data-selected={(open && featured) || undefined} {...pressCue(phase === "select" && featured)}>
                                            <span className="agent-row-title">
                                                <RowPreview mock={mock} status={status} revised={revised} reveal={phase === "idea"}/>
                                                <strong>{mock.name}</strong>
                                            </span>
                                            {approved && featured ? <span className="agent-status-label" data-tone="passed">Approved</span> : <MockStatusLabel status={status}/>}
                                            <span className="agent-row-am">{mock.am}</span><span className="agent-row-version">{mock.v}</span>
                                        </li>
                                    })}
                                </ul>
                            </div>
                            <aside className="agent-monitor-detail" aria-label="Selected mock details" data-open={open}>
                                {open && <>
                                    <header><div><small>Ticketmaster · 0412</small><h3>{disneyMock.name}</h3></div><BoardIcon name="icon10"/></header>
                                    <p>I need mocks of the latest Disney+ offer on Ticketmaster.</p>
                                    <div className="agent-monitor-preview" {...pressCue(phase === "expand")}>
                                        <DisneyMock revised={false}/>
                                        {revised && <div className="agent-board-preview-revision"><DisneyMock revised/></div>}
                                    </div>
                                    <div className="agent-inspector">
                                        <div className="agent-inspector-heading" {...pressCue(phase === "checks-press")}><strong>Checks</strong><span>18/18 before · 24/24 after · 3 notes</span><BoardIcon name="icon11"/></div>
                                        {phase === "checks" && <p className="agent-check-note"><b>Idea · format needs review</b><br/>Ticketmaster doesn’t run Hero Text live. Text is supported on the confirmation surface.</p>}
                                    </div>
                                    <div className="agent-inspector"><div className="agent-inspector-heading"><strong>Request</strong><span>Sam Taylor · Ads preview</span><BoardIcon name="icon11"/></div></div>
                                    <RevisionThread phase={phase} draft={walkthrough?.draft ?? ""} reply={walkthrough?.reply ?? ""} showReply={revised && !compactThread}/>
                                    <span className="agent-board-approve" data-approved={approved || undefined} {...pressCue(phase === "approve")}>
                                        {approved ? <><SiteIcon name="check" size={13}/>Approved for client</> : "Approve for client"}
                                    </span>
                                    <div className="agent-detail-links">{detailLinks.map(([label, icon]) => <span key={label}><BoardIcon name={icon}/>{label}</span>)}</div>
                                </>}
                            </aside>
                        </div>
                        {walkthrough && <span className="agent-board-cursor" ref={cursor} aria-hidden="true"
                            data-visible={["select", "checks-press", "compose-focus", "send", "expand", "approve"].some(item => item === phase)}>
                            <i key={phase}/>
                        </span>}
                    </div>
                </div>
                {walkthrough && <div className="agent-review-modal" data-open={phase === "preview-enter" || phase === "preview"} aria-hidden="true">
                    <div className="agent-review-modal-content">
                        <header><div><small>Ticketmaster · 0412</small><strong>Disney+ on Ticketmaster</strong></div><BoardIcon name="icon10"/></header>
                        <DisneyMock revised/>
                    </div>
                </div>}
            </div>
        </div>
    </div>
}

function RevisionThread({ phase, draft, reply, showReply }: { phase?: ReviewPhase; draft: string; reply: string; showReply: boolean }) {
    const thinking = phase === "working"
    const replying = phase === "reply"
    const sent = thinking || replying || showReply
    const drafting = phase === "compose-focus" || phase === "compose" || phase === "send"
    return <div className="agent-revision-thread">
        <h4>Revisions</h4>
        {sent && <div className="agent-message agent-message--reviewer"><p>{feedback}</p><time>10:02</time></div>}
        {sent && <div className="agent-message">
            <small>Mock agent</small>
            <div className="agent-message-body">
                {thinking ? <div className="agent-thinking">
                    <span>Thinking</span><span className="agent-thinking-dots" aria-hidden="true"><i/><i/><i/></span>
                </div> : <p>{replying ? <>{reply}<span className="agent-composer-caret" aria-hidden="true"/></> : agentReply}</p>}
            </div>
        </div>}
        <div className="agent-feedback-composer" data-drafting={drafting || undefined}>
            <p data-placeholder={(!draft && phase !== "compose") || undefined} data-review-cue={phase === "compose-focus" || undefined}>
                {phase === "compose" ? <>{draft}<span className="agent-composer-caret" aria-hidden="true"/></> : draft || "Message the agent"}
            </p>
            <span className="agent-board-send" {...pressCue(phase === "send")}>Send</span>
        </div>
    </div>
}

export function AgentRevision({ playing, cover = false }: { playing: boolean; cover?: boolean }) {
    const viewport = useRef<HTMLDivElement>(null)
    const elapsed = useRef(0)
    const [time, setTime] = useState(0)
    const [visible, setVisible] = useState(false)
    const [paused, setPaused] = useState(false)
    const [reduced, setReduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    const [manual, setManual] = useState(false)
    const reducedPoster = reduced && !manual
    const complete = reducedPoster || time >= lastBeat.start
    const suspended = !playing || paused || !visible
    const running = !suspended && !reducedPoster && (cover || !complete)

    useEffect(() => {
        const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
        const change = () => setReduced(preference.matches)
        preference.addEventListener("change", change)
        const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= .35), { threshold: .35 })
        if (viewport.current) observer.observe(viewport.current)
        return () => {
            preference.removeEventListener("change", change)
            observer.disconnect()
        }
    }, [])

    useEffect(() => {
        if (!running) return
        const start = performance.now() - elapsed.current
        const tick = () => {
            const total = performance.now() - start
            elapsed.current = cover ? total % loopDuration : Math.min(lastBeat.start, total)
            setTime(elapsed.current)
        }
        const timer = window.setInterval(tick, 50)
        return () => window.clearInterval(timer)
    }, [running, cover])

    const beat = reducedPoster ? lastBeat : (timeline.find(item => time < item.start + item.duration) ?? lastBeat)
    const beatElapsed = time - beat.start
    const draft = beat.phase === "compose" ? revealText(requestTyping, beatElapsed) : beat.phase === "send" ? feedback : ""
    const reply = beat.phase === "reply" ? revealText(replyTyping, beatElapsed) : ""
    const toggle = () => {
        if (complete) {
            elapsed.current = 0
            setTime(0)
            setManual(true)
            setPaused(false)
        } else {
            setPaused(!paused)
        }
    }

    return <div className="agent-walkthrough" data-paused={suspended} data-review-phase={beat.phase}>
        <div className="agent-walkthrough-viewport" inert aria-hidden="true" ref={viewport}>
            <MockMonitor walkthrough={{ phase: beat.phase, draft, reply }} paused={suspended} reduced={reduced}/>
        </div>
        {!cover && <div className="agent-playback">
            <span aria-live="polite">{beat.label}</span>
            <button type="button" onClick={toggle} disabled={!playing}>
                {complete ? "Replay walkthrough" : paused ? "Play walkthrough" : "Pause walkthrough"}
            </button>
        </div>}
    </div>
}
