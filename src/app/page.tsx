const episodes = [
  {
    number: "03",
    category: "THE GREAT OUTDOORS",
    title: "Taking the scenic route",
    description: "A little less rushing. A few more wrong turns. On finding your own pace in a very busy world.",
    note: "A field guide to noticing: leave your phone in your pocket, follow a new path, and give yourself permission to arrive a little later.",
    art: "route",
    symbol: "↗",
  },
  {
    number: "02",
    category: "FLOCK TOGETHER",
    title: "Good company, no small talk",
    description: "Why the best conversations start when we stop trying to sound interesting.",
    note: "Try asking a friend what has surprised them lately. Make room for a real answer, and let the conversation wander from there.",
    art: "company",
    symbol: "✳",
  },
  {
    number: "01",
    category: "A LITTLE CURIOSITY",
    title: "In defense of winging it",
    description: "You don’t need a five-year plan to take the first slightly wobbly step.",
    note: "Pick one small thing you have been putting off. Trade the perfect plan for a ten-minute experiment. Curiosity counts as progress.",
    art: "wings",
    symbol: "≈",
  },
];

function Goose({ small = false }: { small?: boolean }) {
  return (
    <svg viewBox="0 0 360 360" fill="none" aria-hidden="true" className={small ? "goose-mark" : "goose-illustration"}>
      <path d="M111 271 93 309h40l11-36M200 274l9 35h38l-23-45" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M72 191c7-31 33-47 65-42l47 8c25 4 34-17 31-42l-5-45c-3-30 12-49 34-49 24 0 36 18 33 39l-5 67c-1 26 8 46 5 74-4 48-41 83-100 83-57 0-96-25-106-65l-24-39 25 11Z" fill="#fffdf5" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
      <path d="m276 52 39 18-41 12" fill="#f87952" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
      <circle cx="253" cy="48" r="4" fill="currentColor" />
      <path d="M109 186c28-18 59-12 79 8-10 28-42 40-68 27" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <path d="m219 115 54 8-2 23-50-9Z" fill="#f87952" stroke="currentColor" strokeWidth="4" />
      <path d="m248 140 17 37 17-11-15-28" fill="#f87952" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="site-shell">
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="site-header">
        <a href="#" className="wordmark" aria-label="Loose Goose home"><Goose small />loose goose<span className="wordmark-dot" aria-hidden="true">✳</span></a>
        <nav aria-label="Main navigation">
          <a href="#episodes">The episodes</a>
          <a href="#about">Our little flock</a>
        </nav>
        <a href="#episodes" className="header-cta">Find your next idea <span aria-hidden="true">↗</span></a>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="live-dot" /> A PODCAST CONCEPT FOR CURIOUS MINDS</p>
            <h1 id="hero-title">Less hustle.<br />More <span>honk.</span></h1>
            <p className="hero-description">Big ideas. Small detours. A little waterfowl wisdom.<br className="desktop-break" /> Make room for the wonderfully unexpected.</p>
            <a className="button" href="#episodes">Meet the episodes <span aria-hidden="true">↗</span></a>
            <p className="hero-footnote">Independent spirit. Unreasonably good company.</p>
          </div>
          <div className="hero-art">
            <span className="art-orbit orbit-one" /><span className="art-orbit orbit-two" />
            <span className="art-star star-one" aria-hidden="true">✳</span>
            <span className="art-star star-two" aria-hidden="true">✧</span>
            <span className="art-label">A FRESH PERSPECTIVE</span>
            <Goose />
            <span className="goose-caption">a little offbeat. always curious.</span>
            <span className="honk-stamp">100%<br /><strong>free range</strong><br />thinking</span>
          </div>
        </section>

        <div className="ticker" aria-label="Our philosophy"><span>STAY CURIOUS</span><span aria-hidden="true">✳</span><span>WANDER A LITTLE</span><span aria-hidden="true">✳</span><span>FIND YOUR FLOCK</span><span aria-hidden="true">✳</span><span>MAKE SOME NOISE</span><span aria-hidden="true">✳</span></div>

        <section className="episodes-section" id="episodes" aria-labelledby="episodes-title">
          <div className="section-heading"><div><p className="eyebrow">POSTCARDS FROM THE POND</p><h2 id="episodes-title">Something to ponder.</h2></div><p>A few ideas taking flight.<br />Explore the pilot episode notebooks below.</p></div>
          <div className="episode-grid">
            {episodes.map((episode) => (
              <article className="episode-card" key={episode.number}>
                <div className={`episode-art ${episode.art}`} aria-hidden="true"><span className="episode-number">FIELD NOTES / {episode.number}</span><span className="episode-symbol">{episode.symbol}</span><span className="art-bottom">LOOSE GOOSE RADIO <span>↗</span></span></div>
                <div className="episode-meta"><span>{episode.category}</span><span>NO. {episode.number}</span></div>
                <h3>{episode.title}</h3>
                <p>{episode.description}</p>
                <details><summary>Open the notebook <span aria-hidden="true">+</span></summary><div className="episode-notes"><p>{episode.note}</p><p className="notebook-label">Pilot concept • Audio not yet released</p></div></details>
              </article>
            ))}
          </div>
          <p className="collection-note">A little heads-up: this is our idea pond. These are episode concepts and reflection prompts, not playable recordings. The best things take a little hatching.</p>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title"><span className="about-symbol" aria-hidden="true">✳</span><div><p className="eyebrow">A NOTE FROM THE FLOCK</p><h2 id="about-title">Life’s better a little loose.</h2><p>We believe in good questions, long walks, and conversations that take the scenic route. Loose Goose is a home for curious people who don’t have it all figured out. Pull up a patch of grass. You’re in good company.</p></div><a href="#episodes" className="about-link">Get curious <span aria-hidden="true">↗</span></a></section>
      </main>
      <footer className="site-footer"><a href="#" className="footer-brand">loose goose<span aria-hidden="true"> ✳</span></a><p>Made for wandering minds.</p><nav aria-label="Developer resources"><a href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app" target="_blank" rel="noopener noreferrer">Docs ↗</a><a href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app" target="_blank" rel="noopener noreferrer">Learn ↗</a><a href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app" target="_blank" rel="noopener noreferrer">Examples ↗</a><a href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app" target="_blank" rel="noopener noreferrer">Next.js ↗</a></nav></footer>
    </div>
  );
}
