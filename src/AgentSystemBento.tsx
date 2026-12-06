import type { ReactNode } from "react"
import { MockStatusLabel, agentAsset } from "./AgentMockMonitor"
import "./agent-system-bento.css"

const statusSamples = [
    ["Idea", "#af52de", "4.1:1", "5.2:1"],
    ["Failed check", "#ff3b30", "3.5:1", "4.6:1"],
    ["Flagged by AM", "#ff9500", "2.2:1", "4.8:1"],
    ["Old version", "#ffcc00", "3.1:1", "4.9:1"],
    ["Waiting on AM", "#007aff", "4.0:1", "6.5:1"],
    ["Building", "#30b0c7", "2.6:1", "4.9:1"],
    ["Passed", "#34c759", "2.2:1", "4.9:1"],
] as const

const neutralSamples = [
    ["Ink", "#1d1d1f"], ["Secondary", "#6e6e73"], ["Divider", "#e8e8ed"],
    ["Soft ground", "#f5f5f7"], ["Surface", "#ffffff"],
] as const

const tokenColumns = ["Raw value", "Primitive", "Semantic", "Component"]
const tokenRoutes = [
    ["#FF9500", "orange/500", "status/flagged", "status-label/dot"],
    ["#C93400", "orange/700", "status/flagged-text", "status-label/text"],
    ["#007AFF", "blue/500", "action/primary", "button/primary-bg"],
    ["#1D1D1F", "gray/950", "text/primary", "table/row-title"],
]

const iconSamples = [
    "inbox", "grid", "activity", "scale", "partners", "cube", "search", "chevron",
    "external", "folder", "message", "check", "close", "alert", "flag", "clock",
]

const disneyThumb = "board/disney-ticketmaster-hero.png"
const rowSamples = [
    ["STARZ on Fanatics", "Passed", "Elena Park", "fanatics-thumb.png", "rest"],
    ["Fabletics on Ticketmaster", "Flagged by AM", "Sheryl Ding", "fabletics-thumb.png", "hover"],
    ["Disney+ on Ticketmaster", "Idea", "Sam Taylor", disneyThumb, "selected"],
    ["Capital One Shopping on eBay", "Failed check", "Nina Patel", "ebay-thumb.png", "checked"],
] as const

function SpecimenIcon({ name }: { name: string }) {
    return <img className="agent-specimen-icon" src={agentAsset(`system/${name}.svg`)} alt="" loading="lazy"/>
}

function ColorSamples({ colors, neutral = false }: { colors: readonly (readonly [string, string, ...string[]])[]; neutral?: boolean }) {
    return <ul className="agent-color-samples" data-neutral={neutral || undefined} aria-label={neutral ? "Neutral palette" : "Status palette"}>
        {colors.map(([label, hex]) => <li key={label}>
            <i style={{ backgroundColor: hex }} aria-hidden="true"/>
            <strong>{label}</strong><code>{hex}</code>
        </li>)}
    </ul>
}

function TokenSamples() {
    return <div className="agent-token-paths">
        <div className="agent-token-column-labels" aria-hidden="true">{tokenColumns.map(label => <span key={label}>{label}</span>)}</div>
        {tokenRoutes.map(([hex, ...tokens]) => <dl className="agent-token-path" key={hex}>
            {[hex, ...tokens].map((value, index) => <div key={value}>
                <dt>{tokenColumns[index]}</dt>
                <dd><i style={{ backgroundColor: hex }} aria-hidden="true"/><code>{value}</code></dd>
            </div>)}
        </dl>)}
    </div>
}

function GeometrySamples() {
    return <div className="agent-geometry-samples">
        <div>
            <h4>Spacing</h4>
            <dl className="agent-space-samples">{[4, 8, 12, 16, 24, 40].map(size => <div key={size}>
                <dt><code>space/{size}</code></dt><dd>{size}px<i style={{ inlineSize: size * 2.2 }} aria-hidden="true"/></dd>
            </div>)}</dl>
        </div>
        <div>
            <h4>Corners</h4>
            <ul className="agent-corner-samples">{[["thumb", 6], ["control", 10], ["row", 12], ["panel", 20], ["pill", "full"]].map(([label, radius]) =>
                <li key={label}><i style={{ borderRadius: radius === "full" ? "50%" : radius }} aria-hidden="true"/>{label} {radius}</li>
            )}</ul>
        </div>
        <div>
            <h4>Heights</h4>
            <dl className="agent-height-samples">{[[28, "segment"], [30, "filter"], [34, "nav · search"], [38, "button"], [56, "table row"]].map(([size, label]) =>
                <div key={label}><dt>{size} · {label}</dt><dd aria-hidden="true" style={{ blockSize: Number(size) * .62 }}/></div>
            )}</dl>
        </div>
    </div>
}

function ContrastSamples() {
    return <>
        <div className="agent-contrast-samples">
            <div><h4>Before</h4>
                <ul>{statusSamples.map(([label, hex, before]) => <li key={label}>
                    <span className="agent-raw-status"><i style={{ backgroundColor: hex }} aria-hidden="true"/>{label}</span>
                    <span className="agent-contrast-ratio">{before}</span>
                </li>)}</ul>
            </div>
            <div><h4>After</h4>
                <ul>{statusSamples.map(([label, , , after]) => <li key={label}>
                    <MockStatusLabel status={label}/>
                    <span className="agent-contrast-ratio" data-passes><SpecimenIcon name="contrast-check"/>{after}</span>
                </li>)}</ul>
            </div>
        </div>
        <p className="agent-bento-caption">Tinted pills use darker text. Ratios shown are for the light palette.</p>
    </>
}

function FilterChevron({ active = false }: { active?: boolean }) {
    return <img className="agent-specimen-icon" src={agentAsset(active ? "board/icon6.svg" : "board/icon7.svg")} alt="" loading="lazy"/>
}

function TouchTargets() {
    const samples: [ReactNode, number][] = [
        [<span className="agent-demo-control">This week <FilterChevron active/></span>, 30],
        [<span className="agent-demo-action"><SpecimenIcon name="approve"/>Approve for client</span>, 38],
        [<span className="agent-demo-control" data-segment>Design review 5</span>, 32],
    ]
    return <>
        <ul className="agent-target-samples">{samples.map(([control, size]) => <li key={size}>
            <span className="agent-target-size">44</span><div>{control}</div><span className="agent-target-size" data-drawn>{size}</span>
        </li>)}</ul>
        <p className="agent-bento-caption">Every control has a 44px hit area.</p>
    </>
}

function ComponentSpecimens() {
    return <div className="agent-component-bento">
        <div className="agent-component-sample" data-specimen="status">
            <h4>Status label</h4>
            <div className="agent-demo-line">{statusSamples.map(([label]) => <MockStatusLabel key={label} status={label}/>)}</div>
        </div>
        <div className="agent-component-sample" data-specimen="filter">
            <h4>Filter</h4>
            <div className="agent-demo-line">
                <span className="agent-demo-control" data-plain>All types <FilterChevron/></span>
                <span className="agent-demo-control" data-hover>All types <FilterChevron active/></span>
                <span className="agent-demo-control">This week <FilterChevron active/></span>
                <span className="agent-demo-control" data-filtered>Ads preview · 2 <SpecimenIcon name="filter-close"/></span>
            </div>
            <div className="agent-filter-layout">
                <ul className="agent-demo-menu">
                    <li data-selected><SpecimenIcon name="filter-check"/>Ads preview</li><li>Partner preview</li><li>Email</li>
                </ul>
                <div><h4>Segmented</h4><div className="agent-demo-segments">
                    <span>All 38</span><span data-selected>Design review 5</span><span>Live 1</span>
                </div></div>
            </div>
        </div>
        <div className="agent-component-sample" data-specimen="rows">
            <h4>Table row <span>Rest, hover, selected, checked, loading</span></h4>
            <ul className="agent-demo-rows">{rowSamples.map(([name, status, owner, file, state]) => <li data-state={state} key={state}>
                <span>{state === "checked" && <SpecimenIcon name="row-check"/>}</span>
                <img className="agent-demo-thumb" src={agentAsset(file)} alt="" loading="lazy"/>
                <strong>{name}</strong><MockStatusLabel status={status}/><small>{owner}</small>
            </li>)}
                <li aria-label="Loading row" data-state="loading"><span/><i/><i/><i/><i/></li>
            </ul>
        </div>
        <div className="agent-component-sample" data-specimen="buttons">
            <h4>Buttons</h4>
            <div className="agent-demo-actions">
                <span className="agent-demo-action"><SpecimenIcon name="approve"/>Approve for client</span>
                <span className="agent-demo-action" data-action="secondary">Ask Sam for changes</span>
                <span className="agent-demo-action" data-action="danger">Withdraw approval</span>
                <span className="agent-demo-action" data-action="disabled">Approve for client</span>
                <span className="agent-demo-action"><i className="agent-approval-spinner" aria-hidden="true"/>Approving</span>
            </div>
        </div>
        <div className="agent-component-sample" data-specimen="thumbs">
            <h4>Mock thumbnail <span>Phone, laptop, waiting, building, failed to load</span></h4>
            <ul className="agent-demo-thumbnails">
                <li><img src={agentAsset(disneyThumb)} alt="Phone mock" width="365" height="720" loading="lazy"/></li>
                <li><img src={agentAsset("ebay-thumb.png")} alt="Laptop mock" width="760" height="495" loading="lazy"/></li>
                <li aria-label="Waiting" data-state="waiting"><SpecimenIcon name="waiting"/></li>
                <li aria-label="Building" data-state="building"><SpecimenIcon name="building"/></li>
                <li aria-label="Failed to load" data-state="failed"><SpecimenIcon name="failed"/></li>
            </ul>
        </div>
        <div className="agent-component-sample" data-specimen="feedback">
            <h4>Sync, toast, progress</h4>
            <div className="agent-demo-feedback">
                <div className="agent-demo-line"><span className="agent-sync">Synced 2 min ago</span>
                    <span className="agent-sync" data-state="stale">Synced 3 h ago</span><span className="agent-sync" data-state="offline">Drive disconnected</span></div>
                <div className="agent-demo-toast">Approved Disney+ on Ticketmaster <span>Undo</span></div>
                <div className="agent-demo-progress"><span className="agent-status-label" data-tone="building">Building <small>12 of 24</small></span>
                    <progress value={12} max={24} aria-label="Building progress"/></div>
            </div>
        </div>
    </div>
}

export default function AgentSystemBento() {
    return <div className="agent-system-bento">
        <section className="agent-system-tile" data-panel="palette">
            <h3>Colors that defined the stages of the agent’s progress</h3>
            <div className="agent-palette-samples"><ColorSamples colors={statusSamples}/><ColorSamples colors={neutralSamples} neutral/></div>
        </section>
        <section className="agent-system-tile" data-panel="tokens">
            <h3>Raw value to component</h3><TokenSamples/>
        </section>
        <section className="agent-system-tile" data-panel="icons">
            <h3>Icons, one stroke</h3>
            <div className="agent-icon-specimens">
                <figure><div className="agent-icon-matrix" aria-hidden="true">{iconSamples.map(name => <SpecimenIcon key={name} name={name}/>)}</div>
                    <figcaption>16 icons · Lucide · 1.75 stroke · 16 and 18px</figcaption></figure>
                <figure><div className="agent-icon-grid" aria-hidden="true"><SpecimenIcon name="inbox-grid"/></div>
                    <figcaption>24 grid · 2px padding · round caps</figcaption></figure>
            </div>
        </section>
        <section className="agent-system-tile" data-panel="geometry">
            <h3>Spacing, corners, heights</h3><GeometrySamples/>
        </section>
        <section className="agent-system-tile" data-panel="contrast">
            <h3>Readable status, by default</h3><ContrastSamples/>
        </section>
        <section className="agent-system-tile" data-panel="targets">
            <h3>Small controls, full-size targets</h3><TouchTargets/>
        </section>
        <section className="agent-system-tile" data-panel="components">
            <h3>Components, every state</h3><ComponentSpecimens/>
        </section>
    </div>
}
