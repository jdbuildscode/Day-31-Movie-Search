import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import MovieCard from "./MovieCard";

const mockMovie = {
  id: 1,
  title: "The Dark Knight",
  poster_path: "/dark-knight.jpg",
  release_date: "2008-07-18",
  vote_average: 9.0,
  overview: "Batman faces the Joker.",
};

describe("MovieCard", () => {
  test("renders movie title", () => {
    render(<MovieCard movie={mockMovie} />);
    expect(screen.getByText("The Dark Knight")).toBeInTheDocument();
  });

  test("renders release year", () => {
    render(<MovieCard movie={mockMovie} />);
    expect(screen.getByText("2008")).toBeInTheDocument();
  });

  test("renders rating", () => {
    render(<MovieCard movie={mockMovie} />);
    expect(screen.getByText("⭐ 9.0")).toBeInTheDocument();
  });

  test("renders placeholder when poster is null", () => {
    render(<MovieCard movie={{ ...mockMovie, poster_path: null }} />);
    const img = screen.getByAltText("The Dark Knight");
    expect(img).toHaveAttribute("src", expect.stringContaining("placeholder"));
  });
});
