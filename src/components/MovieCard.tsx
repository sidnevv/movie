import type { Movie } from '@/types/movie';
import React, { useState } from 'react';

interface MovieCardProps {
  movie: Movie;
}

export const MovieCard = React.memo(({ movie }: MovieCardProps) => {
  const { Type, Title, Year, Poster } = movie;
  const [imgError, setImgError] = useState(false);
  const hasPoster = Poster && Poster !== 'N/A' && !imgError;

  const typeStyles = {
    movie: 'bg-indigo-600 text-white shadow-indigo-500/40',
    series: 'bg-emerald-600 text-white shadow-emerald-500/40',
    episode: 'bg-amber-600 text-white shadow-amber-500/40',
    default: 'bg-zinc-700 text-zinc-100 shadow-black/40',
  };

  const currentStyle = typeStyles[Type as keyof typeof typeStyles] || typeStyles.default;

  return (
    <div className="group relative bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 transition-all duration-300 hover:border-indigo-500/50 hover:shadow-[0_0_40px_-15px_rgba(99,102,241,0.4)] flex flex-col">
      <div className="aspect-2/3 overflow-hidden bg-zinc-800 relative">
        {hasPoster ? (
          <img
            src={Poster}
            alt={Title}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-zinc-800 to-zinc-950 border-b border-zinc-800">
            <svg
              className="w-12 h-12 text-zinc-700 mb-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span className="text-zinc-600 font-black text-2xl tracking-tighter">N/A</span>
          </div>
        )}

        <div className="absolute top-3 left-3 z-10">
          <span
            className={`px-2.5 py-1 text-[11px] font-black uppercase tracking-wider rounded-lg shadow-lg ${currentStyle}`}
          >
            {Type}
          </span>
        </div>

        <div className="absolute inset-0 bg-linear-to-t from-zinc-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-4 grow flex flex-col justify-between relative z-20 bg-zinc-900">
        <h3 className="font-bold text-zinc-100 line-clamp-2 group-hover:text-indigo-400 transition-colors leading-tight min-h-10">
          {Title}
        </h3>
        <div className="mt-3 flex items-center gap-3">
          <span className="px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-400 text-xs font-semibold">
            {Year}
          </span>
          <div className="h-px grow bg-zinc-800"></div>
        </div>
      </div>
    </div>
  );
});
