import { useId, type ReactNode } from "react"
import { AgentRevision, MockMonitor, OfferDevice, agentAsset } from "./AgentMockMonitor"
import AgentSystemBento from "./AgentSystemBento"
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
    { label: "Result", tone: "result", items: ["The agent automated 90% of the design process.", "Account managers could get a first draft in minutes.", "Design could focus on the mocks that needed judgment."] },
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
                <p className="agent-chat-reply">Yes! 😅</p>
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

        <AgentChapter name="accuracy" metric="90%" heading="of the design process was automated.">
            <p>Account managers entered the advertiser, partner, and placement with <code>/mockup</code>. The Claude skill built the mockup using Figma templates and live partner pages, ran checks, and saved the original brief with the result. That gave us mockups we were comfortable sharing directly with clients. Designers stepped in when a placement needed judgment.</p>
            <figure className="agent-story-figure">
                <div className="agent-compare">
                    <div><span>Before w/Claude</span><img src={agentAsset("instacart-before.png")} alt="Original Claude mock of Instacart+ on Walmart from Figma" width={659} height={1300} loading="lazy"/></div>
                    <div><span>After w/Agent</span><img src={agentAsset("instacart-after.png")} alt="Design Agent mock of Instacart+ on Walmart from Figma" width={659} height={1300} loading="lazy"/></div>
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
            <AgentSystemBento/>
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
