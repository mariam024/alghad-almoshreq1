import { useEffect, useRef, useState } from 'react'

/*
  Fades and lifts its children in the first time they scroll into view.
  Wrap the OUTSIDE of a card, never the card itself, so the card keeps its own hover transform.
  `delay` (ms) staggers siblings. Reduced-motion users get no movement (see index.css).
*/
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...props }) {
    const ref = useRef(null)
    const [shown, setShown] = useState(false)

    useEffect(() => {
        const node = ref.current
        if (!node) return undefined
        if (!('IntersectionObserver' in window)) {
            setShown(true)
            return undefined
        }
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShown(true)
                    observer.disconnect()
                }
            },
            { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
        )
        observer.observe(node)
        return () => observer.disconnect()
    }, [])

    return (
        <Tag
            ref={ref}
            style={{ transitionDelay: shown ? `${delay}ms` : '0ms' }}
            className={`transition duration-700 ease-out-soft ${shown ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                } ${className}`}
            {...props}
        >
            {children}
        </Tag>
    )
}
