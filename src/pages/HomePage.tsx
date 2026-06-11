import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <main className="home-page">
      <section className="hero">
        <p className="eyebrow">Exhibition launch experience</p>
        <h1 className="hero-title">
          Meet, celebrate, and win with <span>2Gather</span>
        </h1>
        <p className="hero-text">
          This is the scaffolded home page. The main experience is the Spin
          Wheel page, where visitors can win prizes and join the waitlist for
          early access.
        </p>

        <div className="hero-actions">
          <Link to="/spin" className="button button--primary">
            Go to Spin Wheel
          </Link>
          <button className="button button--ghost" type="button">
            Home Coming Soon
          </button>
        </div>
      </section>
    </main>
  );
}
