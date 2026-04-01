import type { FolderVariant } from './types'

export type VariantStyle = {
  backFill:      string
  backStroke:    string
  frontFill:     string
  frontStroke:   string
  blur:          boolean
  glassBlur:     string
  sheenFrom:     string
  sheenTo:       string
  label:         string
  subLabel:      string
  defaultShadow: {
    color:   string
    spread:  number
    blur:    number
    opacity: number
  }
}

export const variantStyles: Record<FolderVariant, VariantStyle> = {
  dark: {
    backFill:    'rgba(18,16,40,0.90)',
    backStroke:  'rgba(124,106,245,0.20)',
    frontFill:   'rgba(18,16,40,0.60)',
    frontStroke: 'rgba(124,106,245,0.28)',
    blur:        true,
    glassBlur:   'blur(20px) saturate(1.6) brightness(0.95)',
    sheenFrom:   'rgba(140,120,255,0.14)',
    sheenTo:     'rgba(140,120,255,0)',
    label:       'text-purple-100',
    subLabel:    'text-purple-400/55',
    defaultShadow: {
      color:   'rgba(20,10,60,0.8)',
      spread:  4,
      blur:    10,
      opacity: 0.9,
    },
  },
  custom: {
    backFill:    '#fabb1a',
    backStroke:  'rgba(255,200,50,0.12)',
    frontFill:   '#fabb1a',
    frontStroke: 'rgba(180,130,30,0.35)',
    blur:        false,
    glassBlur:   '',
    sheenFrom:   'rgba(255,255,255,0.30)',
    sheenTo:     'rgba(255,255,255,0)',
    label:       'text-yellow-950',
    subLabel:    'text-yellow-800/65',
    defaultShadow: {
      color:   'rgba(115, 61, 6, 0.7)',
      spread:  3,
      blur:    6,
      opacity: 1,
    },
  },
}