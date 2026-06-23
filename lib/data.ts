export interface Director {
  name: string
  region: string
}

export interface Movie {
  id: number
  title: string
  director: Director
  year: number
  genre: string[]
  rating: number
  duration: number
  region: string[]
  summary: string
}

const raw = require('@/data.json')

let cached: Movie[] | null = null

export function getAllMovies(): Movie[] {
  if (cached) return cached
  cached = raw.movies.map((m: any, i: number) => ({ ...m, id: i }))
  return cached!
}

export function getMovieById(id: number): Movie | undefined {
  return getAllMovies().find(m => m.id === id)
}

export function searchMovies(query: string): Movie[] {
  const q = query.trim().toLowerCase()
  if (!q) return getAllMovies()
  return getAllMovies().filter(m =>
    m.title.toLowerCase().includes(q) ||
    m.director.name.toLowerCase().includes(q) ||
    m.genre.some(g => g.toLowerCase().includes(q))
  )
}
