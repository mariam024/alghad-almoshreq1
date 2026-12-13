/*
  Hero background: dawn over Egypt, drawn in SVG (no image request).
  Pyramids with the sun rising behind them, desert dunes meeting the Nile with palms.
  Everything is sized from the left edge, so on phones the sun and pyramids stay in view.
*/

const HEIGHT = 900
const WIDTH = 4800
const HORIZON = 650
const SUN = { x: 760, y: 440, r: 90 }
const INK = '#12263f'

const seeded = (seed) => {
    let state = seed
    return () => {
        state = (state * 16807) % 2147483647
        return (state - 1) / 2147483646
    }
}

// Soft closed silhouette from [x, y] ridge points
const ridge = (points) => {
    const [firstX, firstY] = points[0]
    const [lastX, lastY] = points[points.length - 1]
    let d = `M${firstX},${HEIGHT} L${firstX},${firstY}`
    for (let i = 1; i < points.length - 1; i += 1) {
        const [x, y] = points[i]
        const [nextX, nextY] = points[i + 1]
        d += ` Q${x},${y} ${(x + nextX) / 2},${(y + nextY) / 2}`
    }
    return `${d} L${lastX},${lastY} L${lastX},${HEIGHT} Z`
}

const makeRidge = ({ base, amp, seed }) => {
    const random = seeded(seed)
    const waves = [0.55, 0.3, 0.15].map((weight, i) => ({
        weight,
        freq: (0.004 + i * 0.0045) * (0.8 + random() * 0.4),
        phase: random() * Math.PI * 2,
    }))
    const points = []
    for (let x = 0; x <= WIDTH; x += 60) {
        const envelope = 0.35 + 0.65 * (x / WIDTH)
        const wave = waves.reduce((sum, w) => sum + w.weight * Math.sin(x * w.freq + w.phase), 0)
        points.push([x, base - amp * envelope * (0.5 + 0.5 * wave)])
    }
    return points
}

const FAR_HILLS = ridge(makeRidge({ base: 500, amp: 150, seed: 7 }))
const MID_HILLS = ridge(makeRidge({ base: 565, amp: 120, seed: 19 }))

const PALMS = [
    { x: 1860, h: 70 }, { x: 1920, h: 92 }, { x: 1990, h: 64 }, { x: 2060, h: 84 },
    { x: 2400, h: 76 }, { x: 2470, h: 96 },
]

export default function HeroBackground() {
    return (
        <svg
            viewBox={`380 0 1700 ${HEIGHT}`}
            preserveAspectRatio="xMinYMid slice"
            aria-hidden="true"
            focusable="false"
            className="absolute inset-0 -z-30 size-full animate-hero-settle"
        >
            <defs>
                <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#10294d" />
                    <stop offset="0.38" stopColor="#2e4a78" />
                    <stop offset="0.6" stopColor="#7f8fb0" />
                    <stop offset="0.73" stopColor="#eebf8a" />
                    <stop offset="1" stopColor="#eebf8a" />
                </linearGradient>
                <radialGradient id="hero-glow">
                    <stop offset="0" stopColor="#ffcf8a" stopOpacity="0.85" />
                    <stop offset="1" stopColor="#ffcf8a" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="hero-sun" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#ffd68f" />
                    <stop offset="1" stopColor="#f2a24a" />
                </linearGradient>
                <linearGradient id="hero-mist" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#dbe6f0" stopOpacity="0" />
                    <stop offset="0.5" stopColor="#dbe6f0" stopOpacity="0.3" />
                    <stop offset="1" stopColor="#dbe6f0" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="hero-sand-back" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#dcbc8c" />
                    <stop offset="1" stopColor="#a8845a" />
                </linearGradient>
                <linearGradient id="hero-sand-mid" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#c9a470" />
                    <stop offset="1" stopColor="#8f6e4a" />
                </linearGradient>
                <linearGradient id="hero-sand-front" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#a4825a" />
                    <stop offset="1" stopColor="#6f5439" />
                </linearGradient>
                <linearGradient id="hero-water" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#a9b9cb" />
                    <stop offset="0.18" stopColor="#6f86a6" />
                    <stop offset="0.55" stopColor="#2f4b74" />
                    <stop offset="1" stopColor="#10294d" />
                </linearGradient>
                <filter id="hero-blur" x="-10%" y="-60%" width="120%" height="220%">
                    <feGaussianBlur stdDeviation="6" />
                </filter>

                <symbol id="hero-palm" viewBox="0 0 100 150" overflow="visible">
                    <path d="M52 150 C54 110 49 80 50 52" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" />
                    <g fill={INK}>
                        <path d="M50 52 C38 34 14 34 2 50 C20 42 36 44 50 52Z" />
                        <path d="M50 52 C62 34 86 34 98 50 C80 42 64 44 50 52Z" />
                        <path d="M50 52 C34 44 18 56 8 76 C26 62 38 58 50 52Z" />
                        <path d="M50 52 C66 44 82 56 92 76 C74 62 62 58 50 52Z" />
                        <path d="M50 52 C44 34 40 20 44 6 C52 20 54 36 50 52Z" />
                        <path d="M50 52 C56 32 64 22 76 16 C68 30 58 40 50 52Z" />
                        <path d="M50 52 C44 32 36 22 24 16 C32 30 42 40 50 52Z" />
                    </g>
                </symbol>

                <symbol id="hero-felucca" viewBox="0 0 160 150" overflow="visible">
                    <path d="M70 4 L156 112 L30 112 Z" fill="#efe7d6" />
                    <path d="M62 22 L18 112 L56 112 Z" fill="#e0d5bd" />
                    <path d="M70 4 L158 112" stroke={INK} strokeWidth="2.5" fill="none" />
                    <path d="M62 22 L16 112" stroke={INK} strokeWidth="2" fill="none" />
                    <path d="M2 116 C30 146 126 148 158 110 L150 106 L10 106 Z" fill={INK} />
                </symbol>
            </defs>

            {/* Sky and rising sun */}
            <rect x="0" width={WIDTH} height={HEIGHT} fill="url(#hero-sky)" />
            <circle cx={SUN.x} cy={SUN.y} r="450" fill="url(#hero-glow)" />
            <circle cx={SUN.x} cy={SUN.y} r={SUN.r} fill="url(#hero-sun)" />

            {/* Distant misty hills */}
            <path d={FAR_HILLS} fill="#8aa0bb" />
            <rect y="400" width={WIDTH} height="170" fill="url(#hero-mist)" />
            <path d={MID_HILLS} fill="#5c7aa3" />
            <rect y="470" width={WIDTH} height="170" fill="url(#hero-mist)" />

            {/* Pyramids */}
            <polygon points="620,468 430,690 640,690" fill="#c9a577" />
            <polygon points="620,468 640,690 810,690" fill="#6d5748" />
            <polygon points="905,545 800,690 915,690" fill="#c9a577" />
            <polygon points="905,545 915,690 1010,690" fill="#6d5748" />
            <polygon points="1060,600 990,690 1070,690" fill="#c9a577" />
            <polygon points="1060,600 1070,690 1130,690" fill="#6d5748" />

            {/* Dunes */}
            <path d="M0,655 C160,628 320,626 480,648 C700,680 900,660 1180,640 C1400,624 1580,650 1900,740 L1900,900 L0,900 Z" fill="url(#hero-sand-back)" />
            <path d="M0,700 C200,668 420,660 640,690 C860,720 1060,700 1280,676 C1480,654 1640,690 1900,790 L1900,900 L0,900 Z" fill="url(#hero-sand-mid)" />
            <path d="M0,790 C240,748 520,740 780,772 C1040,804 1260,790 1480,770 C1660,756 1780,790 1900,840 L1900,900 L0,900 Z" fill="url(#hero-sand-front)" />

            {/* The Nile (shifted left so it sits in the first screen) */}
            <g transform="translate(-400 0)">
                <path d="M1540,650 L4800,650 L4800,900 L1830,900 C1760,800 1640,700 1540,650 Z" fill="url(#hero-water)" />
                <path d="M1750,652 L1750,640 C1900,632 2100,636 2300,630 C2500,626 2800,636 3000,632 C3100,630 3200,640 3260,652 Z" fill="#1d3a5a" />
                {PALMS.map((palm) => (
                    <use key={palm.x} href="#hero-palm" x={palm.x - palm.h * 0.33} y={640 - palm.h} width={palm.h * 0.66} height={palm.h} />
                ))}
                <use href="#hero-felucca" x="2090" y="709" width="110" height="103" />
                <g transform="translate(0 1624) scale(1 -1)" opacity="0.16">
                    <use href="#hero-felucca" x="2090" y="709" width="110" height="103" />
                </g>
            </g>

            {/* Horizon haze */}
            <rect y="606" width={WIDTH} height="80" fill="url(#hero-mist)" />
            <ellipse cx={SUN.x} cy={HORIZON} rx="420" ry="22" fill="#f5c27a" opacity="0.25" filter="url(#hero-blur)" />
        </svg>
    )
}