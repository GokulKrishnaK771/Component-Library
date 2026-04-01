import { FolderCard } from './components/FolderCard'
import figma from './assets/figma.png'
import japan from './assets/japan.png'



const CARDS = [
  'https://picsum.photos/seed/au1/200/280',
  'https://picsum.photos/seed/au2/200/280',
  'https://picsum.photos/seed/au3/200/280',
  'https://picsum.photos/seed/au4/200/280',
]

const FOLDERS = [
  { variant: 'dark',        name: 'UI/UX Design',   count: 32, stickers: [figma] },
  { variant: 'custom',         name: 'Japan 2023',     count: 108, stickers: [japan] },
] as const

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900  to-black flex items-center justify-center flex-wrap gap-16 p-16">
      {FOLDERS.map(f => (
        <FolderCard
          key={f.variant}
          variant={f.variant}
          folderName={f.name}
          photoCount={f.count}
          stickers={f.stickers}
          cards={CARDS}
          scale={0.75}
        />
      ))}
    </div>
  )
}