import { getAllMovies } from '@/lib/data'
import MovieList from '@/components/MovieList'

export default function HomePage() {
  const movies = getAllMovies()
  return <MovieList movies={movies} />
}
