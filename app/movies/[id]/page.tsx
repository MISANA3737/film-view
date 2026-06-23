import { getMovieById, getAllMovies } from '@/lib/data'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

interface Props {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return getAllMovies().map(m => ({ id: String(m.id) }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const movie = getMovieById(Number(id))
  if (!movie) return {}
  return { title: `${movie.title} - 经典电影` }
}

export default async function MovieDetailPage({ params }: Props) {
  const { id } = await params
  const movie = getMovieById(Number(id))

  if (!movie) notFound()

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href="/"
        className="inline-flex items-center text-sm text-muted hover:text-foreground transition-colors mb-6"
      >
        <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        返回列表
      </Link>

      <article>
        <h1 className="text-3xl font-bold tracking-tight mb-2">{movie.title}</h1>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted mb-6">
          <span className="text-amber-500 font-semibold">{movie.rating}</span>
          <span>{movie.year}</span>
          <span>{movie.duration} 分钟</span>
          <span>{movie.director.name}</span>
          {movie.region.map(r => (
            <span key={r}>{r}</span>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {movie.genre.map(g => (
            <span
              key={g}
              className="text-xs px-3 py-1 rounded-full bg-zinc-100 text-zinc-700"
            >
              {g}
            </span>
          ))}
        </div>

        <p className="leading-relaxed text-foreground/80">{movie.summary}</p>
      </article>
    </div>
  )
}
