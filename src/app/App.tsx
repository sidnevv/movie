import { useCallback, useEffect, useMemo, useState } from 'react';

import { SearchInput } from '@components/SearchInput';
import { MovieList } from '@components/MovieList';
import { useFetch } from '@hooks/useFetch';

import type { Movie, MoviesResponse } from '@/types/movie';

function App() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [movies, setMovies] = useState<Movie[]>([]);

  const url = useMemo(() => {
    if (!search) return null;

    return `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_API_KEY}&s=${encodeURIComponent(
      search,
    )}&page=${page}`;
  }, [search, page]);

  const { data, loading, error, refetch } = useFetch<MoviesResponse>(url);

  const handleSearch = useCallback((value: string) => {
    setSearch(value);
    setPage(1);
    setMovies([]);
  }, []);

  useEffect(() => {
    if (!data?.Search) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMovies((prev) => {
      const ids = new Set(prev.map((m) => m.imdbID));

      const filtered = data.Search.filter((m) => !ids.has(m.imdbID));

      return page === 1 ? data.Search : [...prev, ...filtered];
    });
  }, [data]);

  const totalPages = data ? Math.ceil(Number(data.totalResults) / 10) : 0;

  const hasMore = page < totalPages;

  const handleLoadMore = () => {
    setPage((p) => p + 1);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 antialiased">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <header className="flex flex-col items-center mb-12 space-y-6">
          <h1 className="text-4xl font-bold">MovieFinder</h1>

          <SearchInput onSearch={handleSearch} />
        </header>

        <main className="space-y-8">
          <MovieList movies={movies} loading={loading} error={error} onRetry={refetch} />

          {movies.length > 0 && hasMore && (
            <div className="flex justify-center mt-12 mb-20">
              <button
                onClick={handleLoadMore}
                disabled={loading}
                className="relative group overflow-hidden
                          px-8 py-3.5
                          rounded-2xl
                          bg-indigo-600
                          hover:bg-indigo-500
                          disabled:bg-zinc-800 disabled:text-zinc-500 disabled:cursor-not-allowed
                          text-white font-bold tracking-wide
                          transition-all duration-300 ease-out
                          hover:shadow-[0_0_30px_-5px_rgba(79,70,229,0.6)]
                          active:scale-95
                          flex items-center gap-3"
              >
                {loading ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5 text-white/50"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    <span className="animate-pulse">Loading movies...</span>
                  </>
                ) : (
                  <>
                    <span>Load More</span>
                    <svg
                      className="w-5 h-5 transition-transform duration-300 group-hover:translate-y-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </>
                )}
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
