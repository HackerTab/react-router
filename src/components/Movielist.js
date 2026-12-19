import MovieCard from "./MovieCard";

export default function MovieList({ movies }) {
  if (movies.length === 0) {
    return (
      <p className="empty-state">No movies or TV shows match your filters.</p>
    );
  }

  return (
    <section className="movie-grid" aria-label="Movies and TV shows">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </section>
  );
}