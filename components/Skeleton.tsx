export default function Loading() {
  return (
    <article aria-label="Loading" aria-busy="true">
      <div className="cards">
        {[1, 2, 3].map((n) => (
          <div key={n} className="card animate-pulse h-64" />
        ))}
      </div>
    </article>
  );
}
