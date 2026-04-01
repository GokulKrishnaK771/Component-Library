import { useState } from 'react'
import type { FolderCardProps } from './types'
import { variantStyles } from './variants'

// ── canvas ────────────────────────────────────
const W = 240
const H = 240

// ── back card ─────────────────────────────────
const BACK_W = 190
const BACK_H = 165
const BACK_RX = 14
const BACK_X = (W - BACK_W) / 4
const BACK_Y = 25

// ── front card path ───────────────────────────
const FRONT_D =
    'M102.648 60 L12 60 C5 60 -0.517 66 0.039 72.95 ' +
    'L8.629 180.95 C9.126 187.19 14.333 192 20.592 192 ' +
    'H196.069 C202.267 192 207.446 187.28 208.018 181.11 ' +
    'L215.293 102.61 C215.945 95.57 210.409 89.5 203.345 89.5 ' +
    'H137.369 C133.67 89.5 130.179 87.79 127.905 84.88 ' +
    'L112.112 64.62 C109.838 61.71 106.346 60 102.648 60 Z'

// ── photo cards ───────────────────────────────
const CARD_W = 72
const CARD_H = 96

const REST: { x: number; y: number; r: number }[] = [
    { x: -50, y: 30, r: -12 },
    { x: -28, y: 40, r: -4 },
    { x: 10, y: 40, r: 12 },
    { x: 30, y: 48, r: 12 },
]

const FAN: { x: number; y: number; r: number }[] = [
    { x: -60, y: -10, r: -22 },
    { x: -30, y: -5, r: -7 },
    { x: 10, y: -10, r: 7 },
    { x: 40, y: 0, r: 25 },
]

// ── helper ────────────────────────────────────
function parseRGB(color: string): [number, number, number] {
    const rgba = color.match(/[\d.]+/g)?.map(Number)
    if (rgba && rgba.length >= 3) {
        const s = rgba[0] > 1 ? 255 : 1
        return [rgba[0] / s, rgba[1] / s, rgba[2] / s]
    }
    return [0.48, 0.48, 0.48]
}

// ── component ─────────────────────────────────
export function FolderCard({
    variant = 'transparent',
    folderName,
    photoCount,
    stickers = [],
    cards = [],
    scale = 1,
    colors = {},
    innerShadow = {},
    onClick,
}: FolderCardProps) {
    const [hovered, setHovered] = useState(false)
    const s = variantStyles[variant]

    // merge variant defaults with user color overrides
    const c = {
        backFill: colors.backFill ?? s.backFill,
        backStroke: colors.backStroke ?? s.backStroke,
        frontFill: colors.frontFill ?? s.frontFill,
        frontStroke: colors.frontStroke ?? s.frontStroke,
        sheenFrom: colors.sheenFrom ?? s.sheenFrom,
        sheenTo: colors.sheenTo ?? s.sheenTo,
    }

    // merge inner shadow defaults with user overrides
    const shadow = {
  color:   innerShadow.color   ?? s.defaultShadow.color,
  spread:  innerShadow.spread  ?? s.defaultShadow.spread,
  blur:    innerShadow.blur    ?? s.defaultShadow.blur,
  opacity: innerShadow.opacity ?? s.defaultShadow.opacity,
}

    // parsed inside component — shadow is defined here
    const [sr, sg, sb] = parseRGB(shadow.color)

    // card anchor
    const cardLeft = W / 2 - CARD_W / 2

    return (
        <div
            className="flex flex-col items-start w-fit cursor-pointer select-none"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onClick={onClick}
        >
            {/* scaled folder only */}
            <div style={{ transform: `scale(${scale})`, transformOrigin: 'top center' }}>
                <div style={{ position: 'relative', width: W, height: H }}>

                    {/* ══════════════════════════════
              Z-0  BACK CARD
          ══════════════════════════════ */}
                    {s.blur ? (
                        <div style={{
                            position: 'absolute',
                            left: BACK_X,
                            top: BACK_Y,
                            width: BACK_W,
                            height: BACK_H,
                            borderRadius: BACK_RX,
                            zIndex: 0,
                            background: c.backFill,
                            border: `1px solid ${c.backStroke}`,
                            // inner shadow via inset box-shadow
                            boxShadow: `inset 0 0 ${shadow.blur * 2}px ${shadow.spread}px ${shadow.color}`,
                        }} />
                    ) : (<svg
                        width={W} height={H}
                        viewBox={`0 0 ${W} ${H}`}
                        fill="none"
                        style={{ position: 'absolute', inset: 0, zIndex: 0 }}
                    >
                        <defs>
                            <filter
                                id={`is-${variant}`}
                                x="-8%" y="-8%"
                                width="116%" height="116%"
                                colorInterpolationFilters="sRGB"
                            >
                                <feFlood floodOpacity="0" result="bg" />
                                <feBlend mode="normal" in="SourceGraphic" in2="bg" result="shape" />
                                <feColorMatrix
                                    in="SourceAlpha" type="matrix"
                                    values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                                    result="alpha"
                                />
                                <feMorphology
                                    radius={shadow.spread} operator="erode"
                                    in="SourceAlpha" result="eroded"
                                />
                                <feGaussianBlur
                                    stdDeviation={shadow.blur}
                                    in="eroded" result="blur"
                                />
                                <feComposite
                                    in="blur" in2="alpha"
                                    operator="arithmetic"
                                    k2="-1" k3="1" result="shadow"
                                />
                                <feColorMatrix
                                    in="shadow" type="matrix"
                                    values={`0 0 0 0 ${sr} 0 0 0 0 ${sg} 0 0 0 0 ${sb} 0 0 0 ${shadow.opacity} 0`}
                                />
                                <feBlend mode="normal" in2="shape" />
                            </filter>
                        </defs>
                        <rect
                            x={BACK_X} y={BACK_Y}
                            width={BACK_W} height={BACK_H}
                            rx={BACK_RX}
                            fill={c.backFill}
                            stroke={c.backStroke}
                            strokeWidth={1}
                            filter={`url(#is-${variant})`}
                        />
                    </svg>)}

                    {/* ══════════════════════════════
              Z-10–30  PHOTO CARDS
          ══════════════════════════════ */}
                    {cards.slice(0, 4).map((src, i) => {
                        const rest = REST[i]
                        const fan = FAN[i]
                        return (
                            <div
                                key={i}
                                style={{
                                    position: 'absolute',
                                    width: CARD_W,
                                    height: CARD_H,
                                    borderRadius: 10,
                                    overflow: 'hidden',
                                    border: '2.5px solid rgba(255,255,255,0.9)',
                                    top: 0,
                                    left: cardLeft,
                                    zIndex: 10 + i,
                                    boxShadow: '0 4px 16px rgba(0,0,0,0.5)',
                                    transformOrigin: 'bottom center',
                                    transform: hovered
                                        ? `translate(${fan.x}px, ${fan.y}px) rotate(${fan.r}deg)`
                                        : `translate(${rest.x}px, ${rest.y}px) rotate(${rest.r}deg)`,
                                    transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                                    transitionDelay: hovered
                                        ? `${i * 45}ms`
                                        : `${(cards.length - 1 - i) * 35}ms`,
                                }}
                            >
                                <img
                                    src={src}
                                    alt=""
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        display: 'block',
                                    }}
                                />
                            </div>
                        )
                    })}

                    {/* ══════════════════════════════
              Z-40  FRONT FOLDER
          ══════════════════════════════ */}
                    <div style={{ position: 'absolute', inset: 0, zIndex: 40 }}>

                        {s.blur ? (
                            <>
                                {/* glass base */}
                                <div style={{
                                    position: 'absolute',
                                    inset: 0,
                                    clipPath: `path('${FRONT_D}')`,
                                    background: c.frontFill,
                                    backdropFilter: s.glassBlur,
                                    WebkitBackdropFilter: s.glassBlur,
                                }} />

                                {/* border */}
                                <svg
                                    width={W} height={H}
                                    viewBox={`0 0 ${W} ${H}`}
                                    fill="none"
                                    style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
                                >
                                    <path
                                        d={FRONT_D}
                                        fill="none"
                                        stroke={c.frontStroke}
                                        strokeWidth={1}
                                    />
                                </svg>

                                {/* sheen */}
                                <div style={{
                                    position: 'absolute',
                                    inset: 0,
                                    clipPath: `path('${FRONT_D}')`,
                                    background: `linear-gradient(165deg, ${c.sheenFrom} 0%, ${c.sheenFrom} 25%, ${c.sheenTo} 60%)`,
                                    pointerEvents: 'none',
                                }} />
                            </>
                        ) : (
                            /* solid — mac / windows */
                            <svg
                                width={W} height={H}
                                viewBox={`0 0 ${W} ${H}`}
                                fill="none"
                                style={{ position: 'absolute', inset: 0 }}
                            >
                                <defs>
                                    <linearGradient
                                        id={`sheen-${variant}`}
                                        x1="0" y1="0" x2="0.3" y2="1"
                                    >
                                        <stop offset="0%" stopColor={c.sheenFrom} />
                                        <stop offset="100%" stopColor={c.sheenTo} />
                                    </linearGradient>
                                </defs>
                                <path d={FRONT_D} fill={c.frontFill} />
                                <path d={FRONT_D} fill="none" stroke={c.frontStroke} strokeWidth={1} />
                                <path d={FRONT_D} fill={`url(#sheen-${variant})`} opacity={0.55} />
                            </svg>
                        )}

                        {/* ── folder name + count ── */}
                        <div style={{
                            position: 'absolute',
                            top: 80,
                            left: 18,
                            pointerEvents: 'none',
                        }}>
                            <p className={`text-[14px] font-bold leading-tight ${s.label}`}>
                                {folderName}
                            </p>
                            <p className={`text-[11px] mt-1 ${s.subLabel}`}>
                                {photoCount} Photos
                            </p>
                        </div>

                        {/* ── stickers clipped to folder shape ── */}
                        <div style={{
                            position: 'absolute',
                            inset: 0,
                            clipPath: `path('${FRONT_D}')`,
                            pointerEvents: 'none',
                        }}>
                            <div style={{
                                position: 'absolute',
                                bottom: 68,
                                right: 38,
                                display: 'flex',
                                gap: 6,
                                alignItems: 'flex-end',
                            }}>
                                {stickers.slice(0, 2).map((src, i) => (
                                    <img
                                        key={i}
                                        src={src}
                                        alt=""
                                        style={{
                                            width: 40,
                                            height: 40,
                                            objectFit: 'contain',
                                            transform: `rotate(${[-7, 6][i] ?? 0}deg)`,
                                        }}
                                    />
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}