import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react"
import { AgentRevision, MockMonitor, OfferDevice, agentAsset } from "./AgentMockMonitor"
import AgentSystemBento from "./AgentSystemBento"
import { SiteIcon } from "./icons"

const slug = "agent-design-operations"
export const agentStudyChapters = [
    { id: `${slug}-opening`, label: "Preview" },
    { id: `${slug}-overview`, label: "Overview" },
    { id: `${slug}-shift`, label: "The shift" },
    { id: `${slug}-accuracy`, label: "Automation" },
    { id: `${slug}-dashboard`, label: "Dashboard" },
    { id: `${slug}-system`, label: "System" },
    { id: `${slug}-rules`, label: "Rules" },
    { id: `${slug}-feedback`, label: "Feedback" },
    { id: `${slug}-outcome`, label: "Outcome" },
]

const weeklyMockupBaseline = 10
const latestMockupCount = 330

const overview = [
    { label: "Problem", tone: "problem", items: ["Design had a backlog of pitch requests.", "Account managers tried generating mocks in Claude.", "The output missed real partner and advertiser standards."] },
    { label: "Solution", tone: "solution", items: ["A Claude skill helps account managers build mocks.", "The agent uses partner layouts, assets, and checks.", "A dashboard gives Design one place to review exceptions."] },
    { label: "Result", tone: "result", items: [`${latestMockupCount} mockups in the latest 30 days.`, "Over 80% internal adoption.", "Design could focus on exceptions and final approval."] },
]

function AgentChapter({ name, heading, metric, children }: { name: string; heading: string; metric?: number; children: ReactNode }) {
    const id = `${slug}-${name}`
    return <section className="agent-chapter" id={id} aria-labelledby={`${id}-title`}>
        {metric === undefined
            ? <h2 id={`${id}-title`} data-study-reveal="text">{heading}</h2>
            : <div className="agent-accuracy" data-study-reveal="accent"
                style={{ "--agent-automation-angle": `${metric * 3.6}deg` } as CSSProperties}>
                <h2 id={`${id}-title`}>{heading}</h2>
                <div className="agent-accuracy-visual">
                    <div className="agent-accuracy-dial">
                        <strong>{metric}%</strong>
                        <span>Automated</span>
                    </div>
                    <p className="agent-accuracy-review">
                        <span><strong>{100 - metric}%</strong> Designer polish</span>
                    </p>
                </div>
            </div>}
        {children}
    </section>
}

function ChatBefore() {
    return <div className="agent-before-pair" data-study-stagger>
        <div className="agent-request-chat" data-study-reveal="card">
            <div className="agent-chat-header"><img src={agentAsset("sam-taylor.png")} alt="" width={26} height={26}/><strong>Sam Taylor</strong></div>
            <div className="agent-chat-body">
                <small>Thu 4:52 PM</small>
                <p>I need a full product lookbook for a prospective client by EOD. Can you do that?</p>
                <small>Thu 4:58 PM</small>
                <p className="agent-chat-reply">Yes! 😅</p>
            </div>
            <div className="agent-chat-composer">Message Sam Taylor</div>
        </div>
        <div className="agent-chat-alerts" data-study-reveal="card">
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

function RulesPreview() {
    const versions = [{ name: "0.8.5", ams: 14 }, { name: "0.8.4", ams: 5 }, { name: "0.8.3", ams: 2 }, { name: "0.8.2", ams: 1 }]
    return <div className="agent-rules" data-study-stagger>
        <div data-study-reveal="card"><h3>Rule proposal</h3><p>Every offer button is at least 44px tall.</p><code>min CTA height: 44px</code></div>
        <div data-study-reveal="card"><h3>Who’s on which version</h3><ul>{versions.map(({ name, ams }, index) => <li key={name}>
            <span>{name}</span><meter min={0} max={14} value={ams} data-current={index === 0} aria-label={`Version ${name}`}/><small>{ams} {ams === 1 ? "AM" : "AMs"}</small>
        </li>)}</ul></div>
    </div>
}

function OutcomeEvidence({ playing }: { playing: boolean }) {
    const baselinePer30Days = Math.round(weeklyMockupBaseline * 30 / 7)
    const bars = useRef<HTMLUListElement>(null)
    const [revealed, setRevealed] = useState(false)

    useEffect(() => {
        if (!bars.current) return
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.intersectionRatio < .65) return
            setRevealed(true)
            observer.disconnect()
        }, { threshold: .65 })
        observer.observe(bars.current)
        return () => observer.disconnect()
    }, [])

    return <div className="agent-story-figure agent-outcome" data-study-reveal="media">
        <figure className="agent-output-chart" aria-labelledby={`${slug}-output-title`}>
            <h3 id={`${slug}-output-title`}>Mockups per 30 days</h3>
            <ul className="agent-output-bars" role="list" ref={bars}
                data-motion={playing || undefined} data-revealed={revealed || undefined}
                style={{ "--agent-output-baseline": `${baselinePer30Days / latestMockupCount * 100}%` } as CSSProperties}>
                <li>
                    <div><span>Before self-service</span><strong>~{baselinePer30Days}</strong></div>
                    <span className="agent-output-track" aria-hidden="true"><span className="agent-output-baseline"/></span>
                </li>
                <li>
                    <div><span>Latest 30 days</span><strong>{latestMockupCount}</strong></div>
                    <span className="agent-output-track" aria-hidden="true">
                        <span className="agent-output-baseline"/><span className="agent-output-gain"/>
                    </span>
                    <p className="agent-output-gain-label">~{latestMockupCount - baselinePer30Days} more mockups</p>
                </li>
            </ul>
            <figcaption>The baseline estimates 30 days of output at about {weeklyMockupBaseline} mockups a week.</figcaption>
        </figure>
        <dl className="agent-outcome-stats">
            <div><dt>Internal adoption</dt><dd>&gt;80%</dd></div>
            <div><dt>Partners covered</dt><dd>38 of 58</dd></div>
            <div><dt>Advertisers covered</dt><dd>40 of 80</dd></div>
        </dl>
    </div>
}

export default function AgentCaseStudy({ playing }: { playing: boolean }) {
    return <div className="agent-case-story">
        <div className="agent-overview" aria-label="Project summary" data-study-stagger>{overview.map(({ label, tone, items }) => <section key={tone} data-study-reveal="card">
            <div className="agent-overview-icon" data-tone={tone}><img src={agentAsset(`overview-${tone}.svg`)} alt=""/></div>
            <h3>{label}</h3>
            <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
        </section>)}</div>

        <AgentChapter name="shift" heading="Account managers started making their own mocks.">
            <p data-study-reveal="paragraph">Pitch requests used to land in Chat. An account manager would describe the offer, partner, and deadline, then wait for a designer to build the set. When requests piled up, AMs started making drafts themselves in Claude.</p>
            <figure className="agent-story-figure"><ChatBefore/></figure>
            <h3 className="agent-subhead" data-study-reveal="text">The goal was to make pitch mockups self-serve.</h3>
            <p data-study-reveal="paragraph">Account managers needed to create credible first drafts on their own. Design needed to keep control of partner exceptions and decide what was ready to share with clients.</p>
            <h3 className="agent-subhead" data-study-reveal="text">The first Claude drafts needed a lot of rework.</h3>
            <p data-study-reveal="paragraph">A quick prompt could produce a convincing-looking screen. On inspection, the Disney+ mock missed the Ticketmaster greeting, substituted the logo, and used the wrong buttons and disclosure.</p>
            <figure className="agent-story-figure" data-study-reveal="media"><GenericClaude/></figure>
            <p data-study-reveal="paragraph">Those drafts showed where Claude needed more guidance. I built a skill that used Figma templates and live partner pages to choose the right layout and brand assets. Account managers could run it with <code>/mockup</code> and specify the advertiser, partner, and placement.</p>
        </AgentChapter>

        <AgentChapter name="accuracy" metric={90} heading="My design agent automated mockup production by">
            <figure className="agent-story-figure">
                <div className="agent-compare" data-study-stagger>
                    <div data-study-reveal="card"><span>Before w/Claude</span><img src={agentAsset("instacart-before.png")} alt="Original Claude mock of Instacart+ on Walmart from Figma" width={659} height={1300} loading="lazy"/></div>
                    <div data-study-reveal="card"><span>After w/Agent</span><img src={agentAsset("instacart-after.png")} alt="Design Agent mock of Instacart+ on Walmart from Figma" width={659} height={1300} loading="lazy"/></div>
                </div>
            </figure>
            <p data-study-reveal="paragraph">The 90% covers drafting mockups, running checks, and saving the brief. Designers handled the <strong>remaining 10%</strong> by reviewing partner exceptions and deciding which mockups were ready to share with clients.</p>
        </AgentChapter>

        <AgentChapter name="dashboard" heading="Design owned the exceptions.">
            <p data-study-reveal="paragraph">I built the Mock Monitor around a review queue. Designers could find the mocks that needed a decision and see the preview, original request, and checks together.</p>
            <figure className="agent-story-figure" data-study-reveal="media" aria-label="Mock Monitor dashboard with the Disney+ request open"><MockMonitor/></figure>
            <p data-study-reveal="paragraph">The Disney+ on Ticketmaster mock passed 18 of 18 checks before the build and 24 of 24 after it. It still surfaced as <strong>Idea</strong> because Ticketmaster doesn’t run Hero Text live. That distinction is where Design needed to act.</p>
        </AgentChapter>

        <AgentChapter name="system" heading="The dashboard was designed for triage.">
            <p data-study-reveal="paragraph">Reviewers needed to know which mocks needed attention, who could move them forward, and whether the queue was current. Status labels distinguish a failed check from a mock still building. The account manager’s name makes it clear who to ask for missing details, and the sync indicator shows whether the list is current, stale, or disconnected.</p>
            <AgentSystemBento/>
        </AgentChapter>

        <AgentChapter name="rules" heading="Repeated corrections could become shared rules.">
            <p data-study-reveal="paragraph">I explored a way for designers to turn recurring feedback into a rule, then track which versions of the skill had received it. I’d measure time to first review and the share of ideas reviewed before they reach a client.</p>
            <figure className="agent-story-figure"><RulesPreview/></figure>
        </AgentChapter>

        <AgentChapter name="feedback" heading="Give the agent a specific change, then verify the revision.">
            <p data-study-reveal="paragraph">From the review panel, the designer can tell the agent why the format needs a change and what to use instead. Here, the instruction is to switch from Hero Text to Ticketmaster’s supported Text format and keep the Disney+ logo. The next version comes back to the same thread for review.</p>
            <figure className="agent-story-figure" data-study-reveal="media"><AgentRevision playing={playing}/></figure>
        </AgentChapter>

        <AgentChapter name="outcome" heading="The team made nearly 8× as many mockups.">
            <p data-study-reveal="paragraph">Account managers could start their own drafts, and Design kept responsibility for partner exceptions and final approval.</p>
            <OutcomeEvidence playing={playing}/>
        </AgentChapter>
    </div>
}
