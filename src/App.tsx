import { useState } from "react";
import { useMovies } from "./hooks/useMovies";
import MovieCard from "./components/MovieCard";
import type { Movie } from "./types";

export default function App() {
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const { data, isLoading, isError } = useMovies(query);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setQuery(search);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white px-6 py-10">
      <div className="max-w-7xl mx-auto mb-8 flex items-center justify-between">
        <span className="text-blue-400 font-bold text-lg">JD Builds Code</span>
      </div>
      <h1 className="text-4xl font-bold text-center mb-8">🎬 Movie Search</h1>
      <form
        onSubmit={handleSearch}
        className="max-w-xl mx-auto mb-10 flex gap-2"
      >
        <input
          type="text"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-4 py-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg font-semibold transition-colors"
        >
          Search
        </button>
      </form>
      {isLoading && (
        <p className="text-center text-gray-400">Loading movies...</p>
      )}
      {isError && (
        <p className="text-center text-red-400">
          Something went wrong. Try again.
        </p>
      )}
      {data?.results && (
        <>
          <p className="text-gray-400 text-sm text-center mb-6">
            {query ? `Results for "${query}"` : "Popular Movies"}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 max-w-7xl mx-auto">
            {data.results.map((movie: Movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
