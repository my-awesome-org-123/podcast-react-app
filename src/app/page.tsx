"use client";

import { useState } from "react";

const episodes = [
  {
    id: "slow",
    category: "Slow living",
    title: "The fine art of doing absolutely nothing",
    host: "With Olive Reed",
    duration: "32 min",
    number: "01",
    color: "peach",
    notes:
      "A little less hustle, a little more pond time. Olive explores the joy of an unhurried morning, a wandering walk, and leaving a little room in your day for nothing at all.",
  },
  {
    id: "wild",
    category: "The natural world",
    title: "A field guide to getting a little lost",
    host: "With Robin Marsh",
    duration: "46 min",
    number: "02",
    color: "sage",
    notes:
      "Follow Robin off the beaten path to notice the small wonders hiding in plain sight. A thoughtful invitation to look up, listen closely, and get to know your own patch of wild.",
  },
  {
    id: "flock",
    category: "Good company",
    title: "Finding your people (and your pond)",
    host: "With June & Kit",
    duration: "38 min",
    number: "03",
    color: "lilac",
    notes:
      "June and Kit talk friendship, showing up, and the places that make us feel at home. A warm conversation about building a flock, one small connection at a time.",
  },
];
const categories = [
  "All episodes",
  "Slow living",
  "The natural world",
  "Good company",
  "Saved",
];

function Goose({ small = false }: { small?: boolean }) {
  return (
    <svg
      viewBox="0 0 320 300"
      fill="none"
      aria-hidden="true"
      className={small ? "goose goose-small" : "goose"}
    >
      <path
        d="M86 224c-18 2-35-8-47-24 23 3 38-3 50-17 12-14 27-28 47-31 24-4 40 2 58-5 13-5 17-20 17-40V68c0-26 15-43 37-43 23 0 39 17 39 37 0 20-13 31-28 38v59c0 49-32 84-81 84-39 0-63-8-92-19Z"
        fill="#fffdf3"
        stroke="#263c32"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="m285 57 29 12-30 10"
        fill="#ed9b48"
        stroke="#263c32"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="268" cy="56" r="4" fill="#263c32" />
      <path
        d="M113 185c23-12 40-8 61-3-8 24-34 32-61 23"
        stroke="#263c32"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="m165 243-4 25-24 10m24-10 12 10m25-35 4 25 24 10m-24-10-11 10"
        stroke="#d88035"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M212 116c15 10 29 10 46 1l1 19c-14 8-31 7-48-2Z"
        fill="#8c9b67"
      />
      <path
        d="m217 134-11 31 18-5 6-22"
        fill="#8c9b67"
        stroke="#263c32"
        strokeWidth="2"
      />
    </svg>
  );
}

export default function Home() {
  const [category, setCategory] = useState("All episodes");
  const [saved, setSaved] = useState<string[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);
  const visible = episodes.filter(
    (episode) =>
      category === "All episodes" ||
      (category === "Saved"
        ? saved.includes(episode.id)
        : episode.category === category),
  );

  function toggleSaved(id: string) {
    setSaved((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#" aria-label="Goose Radio home">
          <span className="brand-icon">
            <Goose small />
          </span>
          goose<span className="wordmark-light">radio</span>
          <span className="brand-dot">●</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#episodes">The episodes</a>
          <a href="#about">Our little flock</a>
        </nav>
        <a className="header-cta" href="#episodes">
          Find your next listen <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="live-dot" /> A LITTLE CURIOUS. A LITTLE WILD.
            </p>
            <h1 id="hero-title">
              Good stories.
              <br />
              Great company.
              <br />
              <em>Zero goosebumps.*</em>
            </h1>
            <p className="hero-description">
              Wander into a world of thoughtful conversations,
              <br className="desktop-break" /> happy discoveries, and
              wonderfully ordinary things.
              <br className="desktop-break" /> Podcasts for your own little
              corner of the pond.
            </p>
            <a className="primary-link" href="#episodes">
              Explore the episodes <span aria-hidden="true">↗</span>
            </a>
            <p className="footnote">*Okay, maybe the good kind.</p>
          </div>
          <div
            className="hero-art"
            role="img"
            aria-label="An illustrated goose in a green scarf standing by a peaceful pond"
          >
            <span className="art-caption">LESS SCROLLING, MORE WADDLING.</span>
            <div className="sun" />
            <div className="pond pond-back" />
            <div className="pond pond-front" />
            <span className="reed reed-one" />
            <span className="reed reed-two" />
            <span className="reed reed-three" />
            <div className="hero-goose">
              <Goose />
            </div>
            <span className="honk">oh, hello.</span>
            <span className="sparkle sparkle-one">✳</span>
            <span className="sparkle sparkle-two">✳</span>
            <div className="art-label">
              <span aria-hidden="true">♫</span>
              <div>
                Made for curious ears.<small>And very good geese.</small>
              </div>
            </div>
          </div>
        </section>

        <div
          className="ticker"
          aria-label="Stay curious. Take the scenic route. Find your flock."
        >
          <span>IN GOOD COMPANY</span>
          <span aria-hidden="true">✳</span>
          <span>TAKE THE SCENIC ROUTE</span>
          <span aria-hidden="true">✳</span>
          <span>STAY A LITTLE CURIOUS</span>
          <span aria-hidden="true">✳</span>
          <span>FIND YOUR FLOCK</span>
          <span aria-hidden="true">✳</span>
        </div>

        <section
          id="episodes"
          className="episodes-section"
          aria-labelledby="episodes-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">FRESH FROM THE POND</p>
              <h2 id="episodes-title">Something worth a listen.</h2>
            </div>
            <p>For slow mornings & long ways home.</p>
          </div>
          <div className="filters" role="group" aria-label="Filter episodes">
            {categories.map((item) => (
              <button
                key={item}
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item}
                {item === "Saved" && saved.length > 0
                  ? ` (${saved.length})`
                  : ""}
              </button>
            ))}
          </div>
          <p className="sr-only" role="status">
            {visible.length} {visible.length === 1 ? "episode" : "episodes"}{" "}
            shown
          </p>
          <div className="episode-grid">
            {visible.map((episode) => (
              <article className="episode-card" key={episode.id}>
                <div className={`episode-art ${episode.color}`}>
                  <span className="episode-number">
                    FIELD NOTES / {episode.number}
                  </span>
                  <Goose />
                  <span className="art-word">
                    {episode.id === "slow"
                      ? "take it easy."
                      : episode.id === "wild"
                        ? "wander a little."
                        : "better together."}
                  </span>
                  <button
                    className="save-button"
                    aria-label={`${saved.includes(episode.id) ? "Unsave" : "Save"} ${episode.title}`}
                    aria-pressed={saved.includes(episode.id)}
                    onClick={() => toggleSaved(episode.id)}
                  >
                    {saved.includes(episode.id) ? "♥" : "♡"}
                  </button>
                </div>
                <div className="episode-meta">
                  <span>{episode.category}</span>
                  <span>{episode.duration}</span>
                </div>
                <h3>{episode.title}</h3>
                <p className="host">{episode.host}</p>
                <button
                  className="notes-button"
                  aria-expanded={expanded === episode.id}
                  aria-controls={`notes-${episode.id}`}
                  onClick={() =>
                    setExpanded(expanded === episode.id ? null : episode.id)
                  }
                >
                  {expanded === episode.id
                    ? "Close field notes"
                    : "Read field notes"}
                  <span aria-hidden="true">
                    {expanded === episode.id ? "−" : "+"}
                  </span>
                </button>
                <p
                  id={`notes-${episode.id}`}
                  className="episode-notes"
                  hidden={expanded !== episode.id}
                >
                  {episode.notes}
                </p>
              </article>
            ))}
          </div>
          {visible.length === 0 && (
            <div className="empty-state">
              <h3>Your flock starts here.</h3>
              <p>
                Tap a heart on an episode to keep it here while you explore.
              </p>
              <button
                className="primary-link"
                onClick={() => setCategory("All episodes")}
              >
                Discover episodes ↗
              </button>
            </div>
          )}
          <p className="sample-note">
            A little taste of the pond: an illustrative collection, not playable
            audio. Saved picks stay for this visit.
          </p>
        </section>

        <section
          className="about-section"
          id="about"
          aria-labelledby="about-title"
        >
          <span className="about-mark" aria-hidden="true">
            ✳
          </span>
          <div>
            <p className="eyebrow">BIRDS OF A FEATHER</p>
            <h2 id="about-title">A small pond. A world of stories.</h2>
            <p>
              We believe a good conversation can change the pace of your day.
              <br className="desktop-break" /> Goose Radio is a little space for
              big curiosity. Come as you are. Stay for a story.
            </p>
          </div>
          <a href="#episodes">
            Meet your next favorite <span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>
      <footer>
        <a className="footer-brand" href="#">
          goose radio<span aria-hidden="true"> ↗</span>
        </a>
        <p>Keep your ears open. And your feet a little muddy.</p>
        <a
          href="https://nextjs.org/docs"
          target="_blank"
          rel="noopener noreferrer"
        >
          Built with Next.js ↗
        </a>
        <a
          href="https://nextjs.org/learn"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn Next.js ↗
        </a>
        <a
          href="https://vercel.com/templates?framework=next.js"
          target="_blank"
          rel="noopener noreferrer"
        >
          Templates ↗
        </a>
      </footer>
    </div>
  );
}
