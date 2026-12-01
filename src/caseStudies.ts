import { personalCaseStudies } from "./personalProjects"

/** Case-study narratives use supplied project facts and clearly scoped portfolio recreations. */

/** Media width tiers. Varying these is the main pacing device. */
export type FigureWidth = "bleed" | "full" | "half" | "strip"

export type Block =
    | { kind: "evidence"; name: "uber-context" | "uber-formats" | "macys-decision" | "agent-review" | "branded-comparison" | "expedia-proof" | "pantry-proof"; caption?: string }
    /** ≤45 words. Hanging indent, set apart from everything else. */
    | { kind: "abstract"; text: string }
    /** One sentence, ≤20 words. The largest type in the body. */
    | { kind: "thesis"; text: string }
    /** What is simplified, redacted or recreated, and why. */
    | { kind: "confidential"; text: string }
    /** Small label → optional one-line thesis → optional body. */
    | { kind: "section"; label: string; thesis?: string; body?: string; visual?: "macys-offer" | "agent-review" }
    | {
          kind: "figure"
          width: FigureWidth
          src?: string
          alt?: string
          caption?: string
      }
    | {
          kind: "figurePair"
          items: { src?: string; alt?: string }[]
          caption?: string
      }
    /** The failure unit: what you tried, and the mechanism that killed it. */
    | {
          kind: "attempt"
          label: string
          body: string
          won?: boolean
          reasons?: string[]
          src?: string
      }
    /** Short noun phrases, not sentences. */
    | { kind: "insights"; items: string[] }
    /** 01/02/03 → one word → a question. */
    | {
          kind: "criteria"
          items: { word: string; question: string }[]
      }
    /** Groups figures under a system name. Turns features into architecture. */
    | {
          kind: "layer"
          name: string
          thesis: string
          figures: { src?: string; alt?: string; caption?: string }[]
      }
    /** One per case study, maximum. Skip the block rather than use a weak one. */
    | { kind: "quote"; text: string; who: string; role: string }
    | { kind: "numbers"; items: { value: string; label: string }[] }
    | { kind: "splitOutcome"; business: string[]; design: string[] }
    | { kind: "takeaway"; title: string; body: string }
    /** Honest note that the work is still moving. */
    | { kind: "wip"; text: string }
    /** The outtake. Ends on a human detail instead of a metric. */
    | { kind: "appendix"; title: string; body: string }
    /** A live component rather than a still. Named so the data stays data. */
    | {
          kind: "animation"
          name: "uber-loop"
          width: FigureWidth
          caption?: string
      }

export interface CaseStudy {
    slug: string
    result?: string
    status?: string
    /** Shown in the masthead and the browser tab. */
    title: string
    /** The client, or a category descriptor if the name cannot be used. */
    client: string
    year: string
    role: string
    team?: string
    skills?: string
    duration: string
    /** Named for your own reference; does not render. */
    shape: "Iteration" | "Gallery" | "System" | "Reframe"
    /** Indexes the card palette, so the page is tinted like the card it came from. */
    paletteIndex: number
    /** Continuous figure numbering, like a paper. Off for Gallery. */
    numbered: boolean
    blocks: Block[]
    /** Slug of the next case study, previewed at the foot of the page. */
    next: string
    /** One line previewing this study where it is linked from elsewhere. */
    preview: string
}

/**
 * Case study pages all live at /work/<slug>/, so artwork in public/ is two
 * levels up. Relative rather than root-absolute so the paths survive both the
 * apex domain and the project-pages subpath.
 */
const img = (n: number) => `../../projects/project-0${n}.jpg`


export const caseStudies: CaseStudy[] = [
    {
        "slug": "uber-ads",
        "title": "Uber Eats Contextual Advertising",
        "client": "Uber Eats",
        "year": "2026",
        "role": "Lead Product Designer",
        "duration": "5 months",
        "shape": "Gallery",
        "paletteIndex": 0,
        "numbered": false,
        "next": "",
        "preview": "Relevant offers during the wait between ordering and delivery.",
        "blocks": [
            {
                "kind": "section",
                "label": "Goal",
                "thesis": "Make the existing offer meaningfully relevant to the moment.",
                "body": "After checkout, customers repeatedly check their phones to track their order’s arrival. Rokt’s existing offers had stalled, showing only marginal performance gains as advertiser eligibility expanded. Our task was to create an Uber Eats-specific advertisement that matched the customer’s purchase experience."
            },
            {
                "kind": "section",
                "label": "Approach",
                "thesis": "Connect the offer to the order.",
                "body": "Use the vendor, order items, total, and time of day to shape the message. A breakfast order creates a natural moment for a New York Times offer to catch the morning news. A pizza dinner order surfaces a Disney+ trial to watch while you eat."
            },
            {
                "kind": "evidence",
                "name": "uber-context",
                "caption": "Slide between breakfast and dinner to see how the meal and time of day shape the offer."
            },
            {
                "kind": "section",
                "label": "Design decision",
                "thesis": "One placement, different kinds of relevance.",
                "body": "A consistent container holds different partner assets, messages, and actions. The primary action names what happens next, and the secondary action lets the customer continue without accepting."
            },
            {
                "kind": "evidence",
                "name": "uber-formats"
            },
            {
                "kind": "takeaway",
                "title": "Reflection",
                "body": "The contextual message matters as much as the placement. Showing why an offer belongs in this moment makes the interaction easier to understand than adding more visual emphasis."
            }
        ],
        "team": "Product designers, AI engineers, and a PM",
        "skills": "Advertising strategy, interaction design, prototyping"
    },
    {
        "slug": "macys-bag-page",
        "title": "Macy’s Bag Page",
        "client": "Macy’s",
        "year": "2026",
        "role": "Product Designer",
        "team": "Product designers, AI engineers, software engineers, and leadership",
        "skills": "Figma, AI prototyping, strategy",
        "duration": "8 months",
        "shape": "Iteration",
        "paletteIndex": 0,
        "numbered": false,
        "next": "",
        "preview": "Give customers a clear incentive to add a second item to their bag.",
        "blocks": [
            {
                "kind": "section",
                "label": "Goal",
                "thesis": "How to get customers to buy more, easily.",
                "body": "Macy’s wanted shoppers to buy more items per order. Their hypothesis was that this would happen predominantly on the bag page, where last-minute additions carry less decision fatigue."
            },
            {
                "kind": "section",
                "label": "Approach",
                "thesis": "Add a relevant item to unlock the next.",
                "body": "Adding cufflinks to a dress-shirt order unlocks an exclusive discount on the same shirt in another color.",
                "visual": "macys-offer"
            },
            {
                "kind": "section",
                "label": "Result",
                "thesis": "18% of eligible customers added the discounted item.",
                "body": "Our machine-learning model identified customers eligible for an exclusive discount, then surfaced relevant products. Of those customers, 18% completed their purchase with the two additional items."
            }
        ]
    },
    {
        "slug": "agent-design-operations",
        "title": "Rokt Design Agents",
        "client": "Rokt",
        "year": "2026",
        "role": "Developer",
        "duration": "1 month",
        "shape": "System",
        "paletteIndex": 0,
        "numbered": false,
        "next": "",
        "preview": "An agent builds client mockups from a GTM request, with designer review before approval.",
        "blocks": [
            {
                "kind": "section",
                "label": "Problem",
                "thesis": "Design requests were slowing down deals.",
                "body": "When Rokt pitches to a new client, the team needs a variety of advertising mockups for approval. As the network expanded, design output slowed and delayed deals. Could AI enable go-to-market (GTM) teams to create and manage these mockups when a new client enters the pipeline?"
            },
            {
                "kind": "section",
                "label": "Approach",
                "thesis": "Let the agent build. Let the designer review.",
                "body": "The agent uses context from Figma templates and live client pages to build designs requested by GTM. Tickets move through Queue, Building, For review, and Complete. A designer then inspects the output, requests changes, or approves it for the pitch.",
                "visual": "agent-review"
            },
            {
                "kind": "section",
                "label": "Result",
                "thesis": "From month-long waits to designs ready by lunch.",
                "body": "My agent pipeline enabled GTM to own the design approval process with clients, reducing deal timelines from multiple weeks to as little as a single email confirming the mockups look good."
            },
            {
                "kind": "takeaway",
                "title": "Reflection",
                "body": "Autonomy makes the review boundary more important. The system should make the proposed output easy to inspect and leave the final approval unmistakably human."
            }
        ],
        "team": "Product leadership as advisors",
        "skills": "Claude Code, AI workflow design, 0–1 development"
    },
    {
        "slug": "branded-layouts",
        "title": "Branded Offers",
        "client": "Rokt",
        "year": "2026",
        "role": "Lead Product Designer",
        "duration": "",
        "shape": "System",
        "paletteIndex": 0,
        "numbered": false,
        "next": "",
        "preview": "Branded offer UX that drove $30 million in revenue.",
        "result": "$30M in revenue and a 20% lift in value per transaction in tested accounts.",
        "status": "Verified test result",
        "blocks": [
            {
                "kind": "abstract",
                "text": "A shared offer needs to feel at home across different partner experiences. I designed branded treatments that preserve the underlying offer structure while adapting typography, color, and controls to the partner."
            },
            {
                "kind": "section",
                "label": "The system",
                "thesis": "Keep the offer stable. Let the brand change.",
                "body": "The greeting, offer content, primary action, and decline action keep their roles. Brand tokens change how those elements look without changing what the customer needs to do."
            },
            {
                "kind": "evidence",
                "name": "branded-comparison",
                "caption": "Original Gap, Best Buy, and Depop offer designs, shown side by side."
            },
            {
                "kind": "section",
                "label": "The outcome",
                "thesis": "$30 million in revenue.",
                "body": "The branded UX iteration drove $30 million in revenue by adapting the offer experience to the customer’s transaction and the partner’s brand. In tested accounts, it also delivered a verified 20% value-per-transaction lift."
            },
            {
                "kind": "takeaway",
                "title": "Reflection",
                "body": "A scalable brand system preserves the customer’s understanding while changing the visual language. The reusable part is the relationship between the elements, not a single frozen skin."
            }
        ]
    },
    {
        "slug": "expedia-1p-3p",
        "title": "Expedia Upsell Experience",
        "client": "Expedia",
        "year": "2026",
        "role": "Lead Product Designer",
        "duration": "",
        "shape": "Gallery",
        "paletteIndex": 0,
        "numbered": false,
        "next": "",
        "preview": "Connect a completed flight booking to the next part of the trip.",
        "blocks": [
            {
                "kind": "abstract",
                "text": "A confirmed flight creates a relevant next question: where will the traveler stay, or how will they get there? The placement connects those offers to the trip the customer has just booked."
            },
            {
                "kind": "section",
                "label": "The context",
                "thesis": "Continue the trip, not the checkout.",
                "body": "Booking confirmation remains the anchor. The hotel or onward-travel offer follows as an optional next action, with a clear way to continue without taking it."
            },
            {
                "kind": "evidence",
                "name": "expedia-proof",
                "caption": "The mobile sheet confirms the flight to Honolulu before offering to find a hotel for the same dates."
            },
            {
                "kind": "section",
                "label": "The design decision",
                "thesis": "Keep source and next action understandable.",
                "body": "The offer explains what it is for and gives the customer a specific action. The surrounding confirmation maintains the connection to the original booking."
            },
            {
                "kind": "takeaway",
                "title": "Reflection",
                "body": "The next offer feels more coherent when it follows a need created by the completed booking. The trip supplies the context; the interface should not have to manufacture urgency."
            }
        ]
    },
    {
        "slug": "kalshi-dynamic-ads",
        "title": "Kalshi Dynamic Advertising",
        "client": "Kalshi",
        "year": "2026",
        "role": "Lead Product Designer",
        "duration": "",
        "shape": "Gallery",
        "paletteIndex": 0,
        "numbered": false,
        "next": "",
        "preview": "An advertisement that responds when the market changes.",
        "blocks": [
            {
                "kind": "abstract",
                "text": "Three game cards share a Kalshi offer. Each card keeps its teams, score, and win chances in view, and choosing a matchup reveals its potential payout below."
            },
            {
                "kind": "section",
                "label": "The interaction",
                "thesis": "One event. Two connected values.",
                "body": "San Francisco scores a touchdown and the win chances update. Selecting the matchup brings its card forward and reveals a scripted $37.41 payout if San Francisco wins. Philadelphia’s chance then rises from 43% to 45%, with a $55.56 payout available for comparison before returning to claim the San Francisco offer in the demo."
            },
            {
                "kind": "section",
                "label": "The hierarchy",
                "thesis": "Keep the decision in the foreground.",
                "body": "The selected matchup lifts slightly above the other cards. The larger payout below makes it easy to see what changed when a play happens or a viewer switches games."
            },
            {
                "kind": "takeaway",
                "title": "Reflection",
                "body": "The motion is clearest when it explains a relationship. Keeping both values anchored makes the change legible without animating the entire advertisement."
            }
        ]
    }
]
caseStudies.push(...personalCaseStudies)

export const bySlug = (slug: string) => caseStudies.find(study => study.slug === slug)
