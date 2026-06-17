import type { Movie } from '@/types/movie';
import { MovieCard } from '@components/MovieCard';

interface MovieListProps {
  movies: Movie[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}
export const MovieList = ({ movies, loading, error, onRetry }: MovieListProps) => {
  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="h-[380px] bg-zinc-900 rounded-2xl animate-pulse border border-zinc-800"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="bg-red-500/10 p-4 rounded-full mb-4">
          <svg
            className="w-8 h-8 text-red-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>
        <h3 className="text-xl font-semibold mb-2">Oops! Something went wrong</h3>
        <p className="text-zinc-400 mb-6 max-w-xs">{error}</p>
        <button
          onClick={onRetry}
          className="px-6 py-2 bg-zinc-100 text-zinc-950 font-medium rounded-xl hover:bg-white transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-zinc-500 text-lg">Start typing to find your favorite movies...</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 animate-in fade-in duration-700">
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  );
};
