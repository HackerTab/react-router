import { useEffect, useMemo, useState } from "react";
import { Route, Routes } from "react-router-dom";
import { initialMovies } from "./components/movies";
import Filter from "./components/Filter";
import MovieList from "./components/MovieList";
import MovieDetail from "./components/MovieDetail";
import "./App.css";

const STORAGE_KEY = "watchlist_movies_v1";

const EMPTY_FORM = {
  title: "",
  description: "",
  posterURL: "",
  trailerURL: "",
  rating: 5,
};

function loadInitialMovies() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return initialMovies;
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : initialMovies;
  } catch {
    return initialMovies;
  }
}

export default function App() {
  const [movies, setMovies] = useState(loadInitialMovies);
  const [titleFilter, setTitleFilter] = useState("");
  const [minRating, setMinRating] = useState(0);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
    } catch {
      // Ignore storage quota errors
    }
  }, [movies]);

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
    const trailerURL = form.trailerURL.trim();
    const rating = Number(form.rating);

    if (!title || !description || !posterURL || !trailerURL) {
      setError("Please fill out title, description, poster URL, and trailer URL.");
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
      trailerURL,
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
    <Routes>
      <Route
        path="/"
        element={
          <main className="app">
            <header className="app-header">
              <h1>Watchlist</h1>
              <p>Click any movie card to view its description and trailer.</p>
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
                  onChange={(e) =>
                    setForm({ ...form, posterURL: e.target.value })
                  }
                />
                <input
                  type="url"
                  placeholder="Trailer Embed URL (https://www.youtube.com/embed/...)"
                  value={form.trailerURL}
                  onChange={(e) =>
                    setForm({ ...form, trailerURL: e.target.value })
                  }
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
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                />
              </div>
              <button type="submit">Add to Watchlist</button>
            </form>

            <MovieList movies={filteredMovies} />
          </main>
        }
      />
      <Route path="/movies/:id" element={<MovieDetail movies={movies} />} />
    </Routes>
  );
}