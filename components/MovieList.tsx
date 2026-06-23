'use client'

import { useState } from 'react'
import type { Movie } from '@/lib/data'
import Link from 'next/link'

function getRatingLevel(rating: number) {
  if (rating >= 9.5) return 'text-amber-500'
  if (rating >= 9.0) return 'text-amber-400'
  return 'text-zinc-400'
}

export default function MovieList({ movies }: { movies: Movie[] }) {
  const [query, setQuery] = useState('')

  const filtered = query.trim()
    ? movies.filter(m => {
        const q = query.toLowerCase()
        return (
          m.title.toLowerCase().includes(q) ||
          m.director.name.toLowerCase().includes(q) ||
          m.genre.some(g => g.toLowerCase().includes(q))
        )
      })
    : movies

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="搜索片名、导演、类型..."
          className="search-input w-full h-11 px-4 rounded-xl border border-border bg-white text-sm outline-none transition-all"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-muted py-16">未找到匹配的电影</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(movie => (
            <Link
              key={movie.id}
              href={`/movies/${movie.id}`}
              className="movie-card block bg-white rounded-xl border border-border p-5"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <h2 className="font-medium text-base leading-snug line-clamp-2">
                  {movie.title}
                </h2>
                <span className={`shrink-0 text-sm font-semibold tabular-nums ${getRatingLevel(movie.rating)}`}>
                  {movie.rating}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted">
                <span>{movie.year}</span>
                <span>·</span>
                <span className="truncate">{movie.director.name}</span>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {movie.genre.map(g => (
                  <span key={g} className="text-[11px] px-2 py-0.5 rounded-full bg-zinc-100 text-zinc-600">
                    {g}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
