import { useEffect, type RefObject } from "react"

const revealSelector = "[data-study-reveal]"

export function useStudyScrollReveal(columnRef: RefObject<HTMLDivElement | null>, slug: string) {
    useEffect(() => {
        const column = columnRef.current
        if (!column || typeof IntersectionObserver === "undefined") return

        const root = column.closest(".reader-scroll")
        const viewportBottom = root?.getBoundingClientRect().bottom ?? window.innerHeight
        // A composed figure can reveal its individual panels without fading the outer frame too.
        const pending = Array.from(column.querySelectorAll<HTMLElement>(revealSelector))
            .filter(element => !element.querySelector(revealSelector) && element.getBoundingClientRect().top >= viewportBottom)

        const observer = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue
                entry.target.removeAttribute("data-study-reveal-pending")
                observer.unobserve(entry.target)
            }
        }, { root, rootMargin: "0px 0px -40px" })

        for (const element of pending) {
            element.setAttribute("data-study-reveal-pending", "")
            observer.observe(element)
        }

        return () => {
            observer.disconnect()
            for (const element of pending) element.removeAttribute("data-study-reveal-pending")
        }
    }, [columnRef, slug])
}
