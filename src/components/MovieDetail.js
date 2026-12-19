import { Link, useParams } from "react-router-dom";

function toEmbedUrl(url) {
  if (!url) return "";
  if (url.includes("/embed/")) return url;

  const watchMatch = url.match(/[?&]v=([^&]+)/);
  if (watchMatch) return `https://www.youtube.com/embed/${watchMatch[1]}`;

  const shortMatch = url.match(/youtu\.be\/([^?&]+)/);
  if (shortMatch) return `https://www.youtube.com/embed/${shortMatch[1]}`;

  return url;
}

export default function MovieDetail({ movies }) {
  const { id } = useParams();
  const movie = movies.find((item) => String(item.id) === String(id));

  if (!movie) {
    return (
      <main className="app">
        <section className="detail-card">
          <h2>Movie not found</h2>
          <p>We couldn't find that movie or TV show.</p>
          <Link to="/" className="back-link">
            ← Back to Home
          </Link>
        </section>
      </main>
    );
  }

  const embedSrc = toEmbedUrl(movie.trailerURL);

  return (
    <main className="app">
      <Link to="/" className="back-link">
        ← Back to Home
      </Link>

      <article className="detail-card">
        <div className="detail-header">
          <div>
            <h1>{movie.title}</h1>
            <span className="rating-badge">★ {movie.rating}/5</span>
          </div>
        </div>

        <p className="detail-description">{movie.description}</p>

        {embedSrc ? (
          <div className="video-wrapper">
            <iframe
              src={embedSrc}
              title={`${movie.title} trailer`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <p className="empty-state">No trailer link provided.</p>
        )}
      </article>
    </main>
  );
}