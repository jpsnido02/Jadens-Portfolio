import type { CaseStudy } from "./caseStudies"

export default function StudyCredits({ study }: { study: CaseStudy }) {
    return <dl className="study-credits" data-study-stagger>
        <div data-study-reveal="sample"><dt>Role</dt><dd>{study.role || "—"}</dd></div>
        <div data-study-reveal="sample"><dt>Team</dt><dd>{study.team || "—"}</dd></div>
        <div data-study-reveal="sample"><dt>Skills</dt><dd>{study.skills || "—"}</dd></div>
        <div data-study-reveal="sample"><dt>Duration</dt><dd>{study.duration || "—"}</dd></div>
    </dl>
}
