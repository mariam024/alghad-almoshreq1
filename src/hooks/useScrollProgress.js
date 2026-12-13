import { useLayoutEffect } from 'react'

/**
 * Reports how far the user has scrolled through a tall "track" element:
 * 0 when its top reaches the top of the screen, 1 when its bottom reaches the bottom.
 * `onProgress` is called at most once per animation frame. Keep it stable (useCallback).
 */
export default function useScrollProgress(trackRef, onProgress) {
    useLayoutEffect(() => {
        const track = trackRef.current
        if (!track) return undefined

        let frame = 0

        const update = () => {
            frame = 0
            const { top, height } = track.getBoundingClientRect()
            const range = height - window.innerHeight
            const progress = range > 0 ? Math.min(1, Math.max(0, -top / range)) : 0
            onProgress(progress)
        }

        const request = () => {
            if (!frame) frame = requestAnimationFrame(update)
        }

        update()
        window.addEventListener('scroll', request, { passive: true })
        window.addEventListener('resize', request)
        return () => {
            cancelAnimationFrame(frame)
            window.removeEventListener('scroll', request)
            window.removeEventListener('resize', request)
        }
    }, [trackRef, onProgress])
}