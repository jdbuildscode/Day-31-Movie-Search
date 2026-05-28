import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import App from "./App";

jest.mock("./api/movies", () => ({
  getPopularMovies: jest.fn().mockResolvedValue({
    page: 1,
    results: [],
    total_results: 0,
    total_pages: 0,
  }),
  searchMovies: jest.fn().mockResolvedValue({
    page: 1,
    results: [],
    total_results: 0,
    total_pages: 0,
  }),
}));

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

describe("App", () => {
  test("renders search input", () => {
    render(<App />, { wrapper: createWrapper() });
    expect(screen.getByPlaceholderText("Search movies...")).toBeInTheDocument();
  });

  test("renders search button", () => {
    render(<App />, { wrapper: createWrapper() });
    expect(screen.getByText("Search")).toBeInTheDocument();
  });

  test("renders JD Builds Code branding", () => {
    render(<App />, { wrapper: createWrapper() });
    expect(screen.getByText("JD Builds Code")).toBeInTheDocument();
  });

  test("updates search input on typing", () => {
    render(<App />, { wrapper: createWrapper() });
    const input = screen.getByPlaceholderText(
      "Search movies...",
    ) as HTMLInputElement;
    fireEvent.change(input, { target: { value: "batman" } });
    expect(input.value).toBe("batman");
  });
});
