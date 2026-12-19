import { useMemo, useState } from "react";
import { initialMovies } from "./components/movies.js";
import Filter from "./components/Filter.js";
import MovieList from "./components/Movielist.js";
import "./App.css"

const EMPTY_FORM = {
  title: "",
  description: "",
  posterURL: "",
  rating: 5,
};

export default function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [titleFilter, setTitleFilter] = useState("");
  const [minRating, setMinRating] = useState(0);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");

  const filteredMovies = useMemo(() => {
    const query = titleFilter.trim().toLowerCase();
    return movies.filter((movie) => {
      const matchesTitle = movie.title.toLowerCase().includes(query);
      const matchesRating = movie.rating >= minRating;
      return matchesTitle && matchesRating;
    });
  }, [movies, titleFilter, minRating]);

  function handleAddMovie(e) {
    e.preventDefault();

    const title = form.title.trim();
    const description = form.description.trim();
    const posterURL = form.posterURL.trim();
    const rating = Number(form.rating);

    if (!title || !description || !posterURL) {
      setError("Please fill out title, description, and poster URL.");
      return;
    }

    const newMovie = {
      id:
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : Date.now(),
      title,
      description,
      posterURL,
      rating: Math.min(5, Math.max(1, rating)),
    };

    setMovies((prev) => [newMovie, ...prev]);
    setForm(EMPTY_FORM);
    setError("");
  }

  function handleResetFilters() {
    setTitleFilter("");
    setMinRating(0);
  }

  return (
    <main className="app">
      <header className="app-header">
        <h1>Watchlist</h1>
        <p>Browse, filter, and add your favorite movies or TV shows.</p>
      </header>

      <Filter
        titleFilter={titleFilter}
        minRating={minRating}
        onTitleChange={setTitleFilter}
        onRatingChange={setMinRating}
        onReset={handleResetFilters}
      />

      <form className="add-movie-form" onSubmit={handleAddMovie}>
        <h2>Add a Movie or TV Show</h2>
        {error && <p className="form-error">{error}</p>}
        <div className="form-grid">
          <input
            type="text"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <input
            type="url"
            placeholder="Poster URL (https://...)"
            value={form.posterURL}
            onChange={(e) => setForm({ ...form, posterURL: e.target.value })}
          />
          <select
            value={form.rating}
            onChange={(e) =>
              setForm({ ...form, rating: Number(e.target.value) })
            }
          >
            <option value={5}>5 Stars</option>
            <option value={4}>4 Stars</option>
            <option value={3}>3 Stars</option>
            <option value={2}>2 Stars</option>
            <option value={1}>1 Star</option>
          </select>
          <textarea
            placeholder="Description"
            rows={2}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>
        <button type="submit">Add to Watchlist</button>
      </form>

      <MovieList movies={filteredMovies} />
    </main>
  );
}