export default function Filter({
  titleFilter,
  minRating,
  onTitleChange,
  onRatingChange,
  onReset,
}) {
  return (
    <section className="filter-bar" aria-label="Filter movies">
      <label>
        Title
        <input
          type="text"
          placeholder="Search by title..."
          value={titleFilter}
          onChange={(e) => onTitleChange(e.target.value)}
        />
      </label>

      <label>
        Minimum rating
        <select
          value={minRating}
          onChange={(e) => onRatingChange(Number(e.target.value))}
        >
          <option value={0}>All ratings</option>
          <option value={1}>1+ stars</option>
          <option value={2}>2+ stars</option>
          <option value={3}>3+ stars</option>
          <option value={4}>4+ stars</option>
          <option value={5}>5 stars</option>
        </select>
      </label>

      <button type="button" onClick={onReset}>
        Reset
      </button>
    </section>
  );
}