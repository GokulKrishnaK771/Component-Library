export type FolderVariant = 'transparent' | 'dark' | 'mac' | 'windows'

export interface InnerShadow {
  color?: string
  spread?: number
  blur?: number
  opacity?: number
}

export interface FolderColors {
  backFill?: string
  backStroke?: string
  frontFill?: string
  frontStroke?: string
  sheenFrom?: string
  sheenTo?: string
}

export interface FolderCardProps {
  variant?: FolderVariant
  folderName: string
  photoCount: number
  stickers?: string[]
  cards?: string[]
  scale?: number
  colors?: FolderColors
  innerShadow?: InnerShadow
  onClick?: () => void
}