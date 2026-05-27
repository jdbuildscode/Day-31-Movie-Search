import type { Movie } from "../types";

interface Props {
  movie: Movie;
}

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

export default function MovieCard({ movie }: Props) {
  const posterUrl = movie.poster_path
    ? `${IMAGE_BASE}${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Poster";

  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-200 cursor-pointer">
      <img
        src={posterUrl}
        alt={movie.title}
        className="w-full h-72 object-cover"
      />
      <div className="p-4">
        <h2 className="text-white font-bold text-lg mb-1 truncate">
          {movie.title}
        </h2>
        <div className="flex justify-between items-center">
          <p className="text-gray-400 text-sm">
            {movie.release_date ? movie.release_date.slice(0, 4) : "N/A"}
          </p>
          <span className="bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded-full">
            ⭐ {movie.vote_average.toFixed(1)}
          </span>
        </div>
      </div>
    </div>
  );
}
