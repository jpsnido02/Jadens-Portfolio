import type { CaseStudy } from "./caseStudies"

export default function StudyCredits({ study }: { study: CaseStudy }) {
    return <dl className="study-credits" data-study-reveal="text">
        <div><dt>Role</dt><dd>{study.role || "—"}</dd></div>
        <div><dt>Team</dt><dd>{study.team || "—"}</dd></div>
        <div><dt>Skills</dt><dd>{study.skills || "—"}</dd></div>
        <div><dt>Duration</dt><dd>{study.duration || "—"}</dd></div>
    </dl>
}
