/** Lean opening screen: one big two-line title, small meta in the corners. */
export default function HomeHero() {
  return (
    <section className="home-hero">
      <h1 className="title">
        <span className="title__line">
          <span>Software</span>
        </span>
        <span className="title__line title__line--right">
          <span>Engineer</span>
        </span>
      </h1>

      <div className="hero-meta">
        <p className="hero-meta__left">
          Salt Lake City, Utah
        </p>
        <a href="#experience" className="hero-meta__scroll">
          Scroll <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
