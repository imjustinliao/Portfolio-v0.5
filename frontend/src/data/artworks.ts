export interface Artwork {
  id: string
  image: string
  title: string
  description: string
  year: string
}

const IMG = `${import.meta.env.BASE_URL}images/`

function artImageUrl(n: number): string {
  if (n >= 1 && n <= 71) return `${IMG}art${n}.webp`
  throw new Error(`No art asset configured for art ${n}`)
}

export const artworks: Artwork[] = Array.from({ length: 71 }, (_, i) => {
  const n = i + 1
  return {
    id: `art-${n}`,
    image: artImageUrl(n),
    title: '',
    description: '',
    year: '',
  }
})

// Fisher-Yates shuffle for randomizing gallery order
export function shuffleArtworks(arr: Artwork[]): Artwork[] {
  const shuffled = [...arr]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}
