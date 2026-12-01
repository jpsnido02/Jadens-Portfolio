import { useLayoutEffect, type RefObject } from "react"

/** Keep desktop hover/focus labels in the gallery's visible scroll area. */
export function useVisibleProjectBadges(gallery: RefObject<HTMLDivElement | null>, reading: boolean) {
    useLayoutEffect(() => {
        const scrollport = gallery.current
        if (!scrollport || reading) return
        const desktop = matchMedia("(hover: hover) and (pointer: fine) and (min-width: 721px)")
        const entries = Array.from(scrollport.querySelectorAll<HTMLElement>(".project-badges")).map(badges => ({
            badges, visual: badges.parentElement!,
        }))
        let frame = 0
        const measure = () => {
            frame = 0
            const bounds = scrollport.getBoundingClientRect()
            const viewport = window.visualViewport
            const top = Math.max(bounds.top, viewport?.offsetTop ?? 0)
            const bottom = Math.min(bounds.bottom, (viewport?.offsetTop ?? 0) + (viewport?.height ?? innerHeight))
            // Read all geometry first; moving a label never triggers another measurement.
            const positions = entries.map(({ badges, visual }) => {
                const rect = visual.getBoundingClientRect()
                const scale = visual.offsetHeight ? rect.height / visual.offsetHeight : 1
                const inset = 16
                const wasTop = badges.dataset.placement === "top"
                const clipped = desktop.matches && rect.height > 0 && rect.bottom > top && rect.top < bottom
                    && rect.bottom - inset * scale > bottom - (wasTop ? 12 : 4)
                const y = Math.min(visual.offsetHeight - inset - badges.offsetHeight,
                    Math.max(inset, (top + 12 - rect.top) / scale))
                return { badges, clipped, y: Math.max(inset, y) }
            })
            for (const { badges, clipped, y } of positions) {
                if (clipped) {
                    badges.dataset.placement = "top"
                    badges.style.setProperty("--badge-visible-top", `${y}px`)
                } else {
                    delete badges.dataset.placement
                    badges.style.removeProperty("--badge-visible-top")
                }
            }
        }
        const schedule = () => { if (!frame) frame = requestAnimationFrame(measure) }
        const observer = new ResizeObserver(schedule)
        observer.observe(scrollport)
        for (const { badges, visual } of entries) { observer.observe(visual); observer.observe(badges) }
        scrollport.addEventListener("scroll", schedule, { passive: true })
        scrollport.addEventListener("pointerover", schedule, { passive: true })
        scrollport.addEventListener("focusin", schedule)
        scrollport.addEventListener("transitionend", schedule)
        window.addEventListener("resize", schedule)
        window.visualViewport?.addEventListener("resize", schedule)
        window.visualViewport?.addEventListener("scroll", schedule)
        desktop.addEventListener("change", schedule)
        measure()
        return () => {
            cancelAnimationFrame(frame)
            observer.disconnect()
            scrollport.removeEventListener("scroll", schedule)
            scrollport.removeEventListener("pointerover", schedule)
            scrollport.removeEventListener("focusin", schedule)
            scrollport.removeEventListener("transitionend", schedule)
            window.removeEventListener("resize", schedule)
            window.visualViewport?.removeEventListener("resize", schedule)
            window.visualViewport?.removeEventListener("scroll", schedule)
            desktop.removeEventListener("change", schedule)
            for (const { badges } of entries) {
                delete badges.dataset.placement
                badges.style.removeProperty("--badge-visible-top")
            }
        }
    }, [gallery, reading])
}
