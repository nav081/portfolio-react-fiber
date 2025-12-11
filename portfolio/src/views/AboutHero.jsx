// AboutHero.jsx
import '../styles/aboutHero.css';

export default function AboutHero() {
  return (
    <section className="about-hero">
      {/* Fixed header bar */}
      <header className="hero-header-fixed">
        <div className="hero-left">Strategic Life & Career Coach</div>
        <div className="hero-center">KASIA SIWOSZ</div>
        <div className="hero-right">For London’s top 1%</div>
      </header>

      {/* Scrollable body */}
      <div className="hero-body">
        <div className="hero-column left">
          <p>LIFE COACH TO THE TOP 1%</p>
          <p>FORMER WTA PRO TENNIS PLAYER</p>
          <p>UC BERKELEY GRADUATE</p>
        </div>

        <div className="hero-image">
          <img src="/kasia.jpg" alt="Kasia Siwosz seated" />
        </div>

        <div className="hero-column right">
          <p>ENTREPRENEUR</p>
          <p>INVESTMENT BANKER</p>
          <p>VENTURE CAPITALIST</p>
        </div>
      </div>
    </section>
  );
}