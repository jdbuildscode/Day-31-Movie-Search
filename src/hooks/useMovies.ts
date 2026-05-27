import { useQuery } from "@tanstack/react-query";
import { searchMovies, getPopularMovies } from "../api/movies";
import type { MovieResponse } from "../types";

export const useMovies = (query: string) => {
  return useQuery<MovieResponse, Error>({
    queryKey: ["movies", query],
    queryFn: (): Promise<MovieResponse> =>
      query ? searchMovies(query) : getPopularMovies(),
  });
};
