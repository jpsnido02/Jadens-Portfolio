import { useId, type ReactNode } from "react"
import { AgentRevision, MockMonitor, MockStatusLabel, OfferDevice, agentAsset } from "./AgentMockMonitor"
import { SiteIcon } from "./icons"

const slug = "agent-design-operations"
export const agentStudyChapters = [
    { id: `${slug}-opening`, label: "Preview" },
    { id: `${slug}-overview`, label: "Overview" },
    { id: `${slug}-shift`, label: "The shift" },
    { id: `${slug}-accuracy`, label: "Accuracy" },
    { id: `${slug}-dashboard`, label: "Dashboard" },
    { id: `${slug}-system`, label: "System" },
    { id: `${slug}-feedback`, label: "Feedback" },
    { id: `${slug}-rules`, label: "What’s next" },
]

const overview = [
    { label: "Problem", tone: "problem", items: ["Design had a backlog of pitch requests.", "Account managers tried generating mocks in Claude.", "The output missed real partner and advertiser standards."] },
    { label: "Solution", tone: "solution", items: ["A Claude skill helps account managers build mocks.", "The agent uses partner layouts, assets, and checks.", "A dashboard gives Design one place to review exceptions."] },
    { label: "Result", tone: "result", items: ["Mockups reached 90% human-level design accuracy.", "Account managers could get a first draft in minutes.", "Design could focus on the mocks that needed judgment."] },
]

function AgentChapter({ name, heading, metric, children }: { name: string; heading: string; metric?: string; children: ReactNode }) {
    const id = `${slug}-${name}`
    return <section className="agent-chapter" id={id} aria-labelledby={`${id}-title`}>
        <h2 id={`${id}-title`} className={metric ? "agent-accuracy" : undefined}>
            {metric ? <><strong>{metric}</strong>{" "}<span>{heading}</span></> : heading}
        </h2>
        {children}
    </section>
}

function ChatBefore() {
    return <div className="agent-before-pair">
        <div className="agent-request-chat">
            <div className="agent-chat-header"><img src={agentAsset("sam-taylor.png")} alt="" width={26} height={26}/><strong>Sam Taylor</strong></div>
            <div className="agent-chat-body">
                <small>Thu 4:52 PM</small>
                <p>I need a full product lookbook for a prospective client by EOD. Can you do that?</p>
                <small>Thu 4:58 PM</small>
                <p className="agent-chat-reply">Yes!</p>
            </div>
            <div className="agent-chat-composer">Message Sam Taylor</div>
        </div>
        <div className="agent-chat-alerts">
            {[
                ["Nina Patel", "Macy’s holiday page mocks for Monday?"],
                ["Ads AMs", "12 new messages"],
                ["Sheryl Ding", "Can you add images to the Ticketmaster ones?"],
                ["Sydney Gee", "Grubhub × Capital One, desktop and mobile please"],
            ].map(([name, message]) => <div className="agent-chat-alert" key={name}>
                <img src={agentAsset("chat-mark.png")} alt="" width={20} height={20}/>
                <div><strong>{name}</strong><p>{message}</p></div>
            </div>)}
        </div>
    </div>
}

const genericIssues = [
    ["greeting", "Generic greeting", "It didn’t reference the ticket purchase."],
    ["logo", "Invented logo", "The model substituted its own artwork."],
    ["copy", "Plain offer copy", "The layout didn’t follow the partner’s format."],
    ["actions", "Mismatched actions", "Button styles and heights differed."],
    ["disclosure", "Incorrect disclosure", "It used “Sponsored Ad” instead of “Powered by Rokt.”"],
] as const

function GenericClaude() {
    const prefix = useId()
    return <div className="agent-generic" id={`${slug}-issue-notes`}>
        <div className="agent-claude">
            <div className="agent-chat-header"><span><img src={agentAsset("claude-mark.svg")} alt="" width={16} height={16}/></span><strong>Claude</strong></div>
            <div className="agent-claude-body"><p>Make me a mock of a Disney+ offer on Ticketmaster’s order confirmation page for a pitch tomorrow.</p>
                <p>Here’s a polished mock of the Disney+ offer on the confirmation page.</p>
                <div><SiteIcon name="library" size={16}/><span><strong>Ticketmaster × Disney+ mock</strong><small>Interactive artifact</small></span></div>
            </div>
        </div>
        <OfferDevice annotationPrefix={prefix}/>
        <ol className="agent-generic-issues" aria-label="Issues in the Claude draft">{genericIssues.map(([key, name, why], index) => <li key={key}>
            <a data-issue-note={index + 1} href={`#${prefix}-${key}`} aria-labelledby={`${prefix}-${key}-label`} aria-describedby={`${prefix}-${key}-note`}>
                <span className="agent-issue-badge" aria-hidden="true">{index + 1}</span>
                <span className="agent-issue-copy"><strong id={`${prefix}-${key}-label`}>{name}</strong><span id={`${prefix}-${key}-note`}>{why}</span></span>
            </a>
        </li>)}</ol>
    </div>
}

const statusContrast = [
    ["Idea", "4.1", "5.2"], ["Failed check", "3.5", "4.6"], ["Flagged by AM", "2.2", "4.8"],
    ["Old version", "3.1", "4.9"], ["Waiting on AM", "4.0", "6.5"], ["Building", "2.6", "4.9"], ["Passed", "2.2", "4.9"],
] as const

function SystemDetails() {
    return <>
        <div className="agent-system-decisions">
            <div><h3>Separate progress from action</h3><p>Building and Waiting on AM identify who owns the next step. Failed check, Flagged by AM, and Old version tell the reviewer why an item might need attention.</p></div>
            <div><h3>Keep evidence with the decision</h3><p>The original request, device preview, check results, and skill version stay on the selected row’s detail panel.</p></div>
            <div><h3>Make repeated actions predictable</h3><p>Rows, filters, status labels, and review buttons share the same spacing and interaction rules. The selected row stays distinct from the status it carries.</p></div>
        </div>
        <div className="agent-system-visuals">
            <figure className="agent-contrast">
                <h3>Readable status, by default</h3>
                <table>
                    <thead><tr><th scope="col">Status</th><th scope="col">Before</th><th scope="col">After</th></tr></thead>
                    <tbody>{statusContrast.map(([status, before, after]) => <tr key={status}>
                        <th scope="row"><MockStatusLabel status={status}/></th><td>{before}:1</td><td>{after}:1</td>
                    </tr>)}</tbody>
                </table>
                <figcaption>The labels pair readable text with distinct colors. Ratios shown are from the light palette.</figcaption>
            </figure>
            <figure className="agent-tokens">
                <h3>From color to component</h3>
                <dl>
                    <div><dt>Primitive</dt><dd><i className="agent-token-swatch" style={{background: "#ff9500"}}/>orange/500</dd></div>
                    <div><dt>Semantic token</dt><dd>status/flagged</dd></div>
                    <div><dt>Text pairing</dt><dd><i className="agent-token-swatch" style={{background: "#c93400"}}/>status/flagged-text</dd></div>
                    <div><dt>In the queue</dt><dd><MockStatusLabel status="Flagged by AM"/></dd></div>
                </dl>
                <div className="agent-token-measurements"><span><b>56px</b> table row</span><span><b>12px</b> row radius</span><span><b>44px</b> target minimum</span></div>
                <figcaption>The same semantic token ties the label to the treatment across the queue and review panel.</figcaption>
            </figure>
        </div>
        <figure className="agent-system-variants">
            <div>
                <h3>Same row, different states</h3>
                <div className="agent-row-sample"><span>STARZ on Fanatics</span><MockStatusLabel status="Passed"/></div>
                <div className="agent-row-sample agent-row-sample--selected"><span>Disney+ on Ticketmaster</span><MockStatusLabel status="Idea"/></div>
                <div className="agent-row-sample"><span>HelloFresh on Eventbrite</span><MockStatusLabel status="Building"/></div>
            </div>
            <div>
                <h3>Make data freshness visible</h3>
                <ul className="agent-sync-states">
                    <li><span className="agent-sync">Synced 2 min ago</span><p>The queue reflects the latest saved mocks.</p></li>
                    <li><span className="agent-sync" data-state="stale">Synced 3 h ago</span><p>Check sync before relying on the list.</p></li>
                    <li><span className="agent-sync" data-state="offline">Drive disconnected</span><p>The queue can’t see new results.</p></li>
                </ul>
            </div>
            <figcaption>Selection uses its own surface. The status label and sync indicator tell reviewers what they can act on.</figcaption>
        </figure>
    </>
}

function RulesPreview() {
    const versions = [{ name: "0.8.5", ams: 14 }, { name: "0.8.4", ams: 5 }, { name: "0.8.3", ams: 2 }, { name: "0.8.2", ams: 1 }]
    return <div className="agent-rules">
        <div><h3>Rule proposal</h3><p>Every offer button is at least 44px tall.</p><code>min CTA height: 44px</code></div>
        <div><h3>Who’s on which version</h3><ul>{versions.map(({ name, ams }, index) => <li key={name}>
            <span>{name}</span><meter min={0} max={14} value={ams} data-current={index === 0} aria-label={`Version ${name}`}/><small>{ams} {ams === 1 ? "AM" : "AMs"}</small>
        </li>)}</ul></div>
    </div>
}

export default function AgentCaseStudy({ playing }: { playing: boolean }) {
    return <div className="agent-case-story">
        <div className="agent-overview" aria-label="Project summary">{overview.map(({ label, tone, items }) => <section key={tone}>
            <div className="agent-overview-icon" data-tone={tone}><img src={agentAsset(`overview-${tone}.svg`)} alt=""/></div>
            <h3>{label}</h3>
            <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
        </section>)}</div>

        <AgentChapter name="shift" heading="Account managers started making their own mocks.">
            <p>Pitch requests used to land in Chat. An account manager would describe the offer, partner, and deadline, then wait for a designer to build the set. When requests piled up, AMs started making drafts themselves in Claude.</p>
            <figure className="agent-story-figure"><ChatBefore/></figure>
            <h3 className="agent-subhead">The first Claude drafts needed a lot of rework.</h3>
            <p>A quick prompt could produce a convincing-looking screen. On inspection, the Disney+ mock missed the Ticketmaster greeting, substituted the logo, and used the wrong buttons and disclosure.</p>
            <figure className="agent-story-figure"><GenericClaude/></figure>
        </AgentChapter>

        <AgentChapter name="accuracy" metric="90%" heading="human-level design accuracy came from grounding the Claude skill in real partner designs.">
            <p>I turned the request into a Claude skill. AMs start with <code>/mockup</code> and name the advertiser, partner, and placement. The skill uses Figma templates and live partner pages to resolve the design, runs checks, and saves the brief alongside the mock for review. We measured accuracy across evaluated mocks.</p>
            <figure className="agent-story-figure">
                <div className="agent-compare">
                    <div><span>Before · General Claude</span><img src={agentAsset("instacart-before.png")} alt="Original Claude mock of Instacart+ on Walmart from Figma" width={659} height={1300} loading="lazy"/></div>
                    <div><span>After · Design Agent</span><img src={agentAsset("instacart-after.png")} alt="Design Agent mock of Instacart+ on Walmart from Figma" width={659} height={1300} loading="lazy"/></div>
                </div>
            </figure>
        </AgentChapter>

        <AgentChapter name="dashboard" heading="Design owned the last 10%.">
            <p>The agent could handle most of the production work. Designers still needed to spot partner exceptions and decide what was ready to share. I built the Mock Monitor around a queue, so a reviewer could find the few items that needed a decision and inspect them in place.</p>
            <figure className="agent-story-figure" aria-label="Mock Monitor dashboard with the Disney+ request open"><MockMonitor/></figure>
            <p>The Disney+ on Ticketmaster mock passed 18 of 18 checks before the build and 24 of 24 after it. It still surfaced as <strong>Idea</strong> because Ticketmaster doesn’t run Hero Text live. That distinction is where Design needed to act.</p>
        </AgentChapter>

        <AgentChapter name="system" heading="The dashboard was designed for triage.">
            <p>Reviewers needed to tell progress, exceptions, and ownership apart at a glance. I built those meanings into the queue, then carried them through the status colors, row states, filters, and review controls.</p>
            <SystemDetails/>
        </AgentChapter>

        <AgentChapter name="feedback" heading="Give the agent a specific change, then verify the revision.">
            <p>From the review panel, the designer can tell the agent why the format needs a change and what to use instead. Here, the instruction is to switch from Hero Text to Ticketmaster’s supported Text format and keep the Disney+ logo. The next version comes back to the same thread for review.</p>
            <figure className="agent-story-figure"><AgentRevision playing={playing}/></figure>
        </AgentChapter>

        <AgentChapter name="rules" heading="Repeated corrections could become shared rules.">
            <p>I explored a way for designers to turn recurring feedback into a rule, then track which versions of the skill had received it. I’d measure time to first review and the share of ideas reviewed before they reach a client.</p>
            <figure className="agent-story-figure"><RulesPreview/></figure>
        </AgentChapter>
    </div>
}
