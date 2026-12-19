import { useState } from "react";
import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  const [imgSrc, setImgSrc] = useState(movie.posterURL);

  return (
    <Link to={`/movies/${movie.id}`} className="movie-card-link">
      <article className="movie-card">
        <img
          src={imgSrc}
          alt={`${movie.title} poster`}
          onError={() =>
            setImgSrc(
              "https://placehold.co/300x450/1e293b/e2e8f0?text=No+Poster"
            )
          }
        />
        <div className="movie-card__body">
          <div className="movie-card__header">
            <h3>{movie.title}</h3>
            <span className="rating-badge">★ {movie.rating}/5</span>
          </div>
          <p>{movie.description}</p>
        </div>
      </article>
    </Link>
  );
}