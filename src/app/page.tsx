"use client";

import { useRef, useState } from "react";

const podcasts = [
  {
    title: "The Curious Circuit",
    host: "Maya Chen",
    category: "Technology",
    description:
      "A human look at the ideas shaping tomorrow, from helpful robots to the hidden design of everyday technology.",
    initials: "CC",
    artwork: "from-violet-700 to-indigo-950",
    accent: "bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-200",
    tagline: "Big ideas. Human stories.",
  },
  {
    title: "Small Wild Things",
    host: "Elliot Reed",
    category: "Nature",
    description:
      "Find a little wonder close to home. Explore city gardens, remarkable insects, and the quiet lives of urban wildlife.",
    initials: "SW",
    artwork: "from-emerald-600 to-teal-950",
    accent: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200",
    tagline: "Wonder is closer than you think.",
  },
  {
    title: "A Seat at the Table",
    host: "Nora Ellis",
    category: "Culture",
    description:
      "Recipes are only the beginning. Meet the people, family traditions, and unexpected histories behind the food we share.",
    initials: "ST",
    artwork: "from-orange-600 to-rose-950",
    accent: "bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-200",
    tagline: "Every dish has a story.",
  },
  {
    title: "Beyond the Footnotes",
    host: "Amir Patel",
    category: "History",
    description:
      "Follow overlooked inventors, forgotten journeys, and small moments that changed history in surprisingly big ways.",
    initials: "BF",
    artwork: "from-amber-600 to-stone-900",
    accent: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200",
    tagline: "The past has more to say.",
  },
  {
    title: "Room to Make",
    host: "Jules Rivera",
    category: "Creativity",
    description:
      "Honest conversations about making things, getting unstuck, and finding your own creative rhythm, one imperfect idea at a time.",
    initials: "RM",
    artwork: "from-fuchsia-600 to-purple-950",
    accent: "bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-950 dark:text-fuchsia-200",
    tagline: "Start somewhere. Make something.",
  },
  {
    title: "Everyday Orbits",
    host: "Ada Brooks",
    category: "Science",
    description:
      "Discover the extraordinary science hiding in ordinary life, from your morning coffee to the stars above your street.",
    initials: "EO",
    artwork: "from-sky-600 to-blue-950",
    accent: "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200",
    tagline: "Ordinary life. Extraordinary science.",
  },
];

const categories = ["All topics", ...new Set(podcasts.map((podcast) => podcast.category))];
const focusStyle =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600 dark:focus-visible:outline-violet-400";

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All topics");
  const searchRef = useRef<HTMLInputElement>(null);
  const search = query.trim().toLowerCase();
  const filteredPodcasts = podcasts.filter(
    (podcast) =>
      (category === "All topics" || podcast.category === category) &&
      [podcast.title, podcast.host, podcast.description].some((value) =>
        value.toLowerCase().includes(search),
      ),
  );
  const hasFilters = query !== "" || category !== "All topics";

  function resetFilters() {
    setQuery("");
    setCategory("All topics");
    searchRef.current?.focus();
  }

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-950 dark:bg-stone-950 dark:text-stone-100">
      <a
        href="#discover"
        className={`sr-only fixed top-4 left-4 z-10 rounded-lg bg-violet-700 px-4 py-3 text-white focus:not-sr-only ${focusStyle}`}
      >
        Skip to discovery
      </a>
      <header className="border-b border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-950">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="flex size-10 items-center justify-center gap-1 rounded-xl bg-violet-700 text-white">
              {[12, 22, 16, 10].map((height, index) => (
                <span key={index} className="w-1 rounded-full bg-current" style={{ height }} />
              ))}
            </span>
            <span className="text-xl font-bold tracking-tight">Elsewhere<span className="text-violet-600 dark:text-violet-400">.</span></span>
          </div>
          <span className="text-xs font-medium tracking-wide text-stone-500 dark:text-stone-400">A little more curious.</span>
        </div>
      </header>

      <main id="discover" className="mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-8 sm:pt-16">
        <section aria-labelledby="discovery-heading">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-800 dark:border-violet-900 dark:bg-violet-950 dark:text-violet-200">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-violet-500" />
            Sample podcast collection
          </div>
          <h1 id="discovery-heading" className="max-w-2xl text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
            Follow your curiosity.
            <span className="block text-violet-700 dark:text-violet-400">Find your next perspective.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-stone-600 dark:text-stone-400">
            Big questions, unexpected stories, and fresh ideas. Explore six fictional podcasts and find a topic that draws you in.
          </p>

          <div role="search" aria-label="Find sample podcasts" className="mt-9">
            <label htmlFor="podcast-search" className="mb-2 block text-sm font-semibold">Search the collection</label>
            <div className="relative max-w-2xl">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="pointer-events-none absolute top-4 left-4 size-5 text-stone-500 dark:text-stone-400">
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="m16 16 4 4" />
              </svg>
              <input
                ref={searchRef}
                id="podcast-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Try a title, host, or idea…"
                aria-describedby="search-help"
                className={`w-full rounded-xl border border-stone-300 bg-white py-3.5 pr-4 pl-12 text-base shadow-sm placeholder:text-stone-500 dark:border-stone-700 dark:bg-stone-900 dark:placeholder:text-stone-400 ${focusStyle}`}
              />
            </div>
            <p id="search-help" className="mt-2 text-xs leading-5 text-stone-500 dark:text-stone-400">Search by title, host, or description. Combine with a topic below.</p>
            <fieldset className="mt-6">
              <legend className="mb-3 text-sm font-semibold">Explore by topic</legend>
              <div className="flex flex-wrap gap-2">
                {categories.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    aria-pressed={category === topic}
                    onClick={() => setCategory(topic)}
                    className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors ${focusStyle} ${category === topic
                      ? "border-violet-700 bg-violet-700 text-white dark:border-violet-500 dark:bg-violet-500"
                      : "border-stone-300 bg-white text-stone-600 hover:border-violet-400 hover:bg-violet-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-violet-500 dark:hover:bg-stone-800"}`}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
        </section>

        <section aria-labelledby="collection-heading" className="mt-10 border-t border-stone-200 pt-7 dark:border-stone-800">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 id="collection-heading" className="text-xl font-bold tracking-tight">{hasFilters ? "Your discoveries" : "The collection"}</h2>
              <p role="status" aria-live="polite" aria-atomic="true" className="text-sm text-stone-500 dark:text-stone-400">
                {filteredPodcasts.length} {filteredPodcasts.length === 1 ? "podcast" : "podcasts"} found
              </p>
            </div>
            {hasFilters && (
              <button type="button" onClick={resetFilters} className={`cursor-pointer rounded text-sm font-semibold text-violet-700 underline-offset-4 hover:underline dark:text-violet-300 ${focusStyle}`}>
                Reset filters
              </button>
            )}
          </div>

          {filteredPodcasts.length > 0 ? (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPodcasts.map((podcast) => (
                <li key={podcast.title} className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm dark:border-stone-800 dark:bg-stone-900">
                  <article className="h-full">
                    <div aria-hidden="true" className={`relative isolate flex h-44 flex-col justify-between overflow-hidden bg-linear-to-br p-6 text-white ${podcast.artwork}`}>
                      <div className="absolute -top-20 -right-8 -z-10 size-64 rounded-full border-[28px] border-white/10" />
                      <div className="absolute -right-4 -bottom-28 -z-10 size-64 rounded-full border-[28px] border-white/10" />
                      <div className="flex items-start justify-between">
                        <span className="text-xs font-medium tracking-[0.2em] uppercase">Elsewhere / Sample</span>
                        <span className="text-4xl font-bold tracking-tighter">{podcast.initials}</span>
                      </div>
                      <p className="max-w-48 text-xl leading-snug font-semibold tracking-tight">{podcast.tagline}</p>
                    </div>
                    <div className="p-6">
                      <span className={`inline-block rounded-md px-2 py-1 text-xs font-semibold ${podcast.accent}`}>{podcast.category}</span>
                      <h3 className="mt-3 text-xl font-bold tracking-tight">{podcast.title}</h3>
                      <p className="mt-1 text-sm font-medium text-stone-500 dark:text-stone-400">With {podcast.host}</p>
                      <p className="mt-3 text-sm leading-6 text-stone-600 dark:text-stone-300">{podcast.description}</p>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-14 text-center dark:border-stone-700 dark:bg-stone-900">
              <span aria-hidden="true" className="text-3xl text-violet-600 dark:text-violet-400">✦</span>
              <h3 className="mt-4 text-xl font-bold">No discoveries just yet</h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-stone-600 dark:text-stone-400">Try a different word, check your spelling, or reset your filters to explore all six sample podcasts.</p>
              <button type="button" onClick={resetFilters} className={`mt-6 cursor-pointer rounded-lg bg-violet-700 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-800 dark:bg-violet-600 dark:hover:bg-violet-500 ${focusStyle}`}>Show all podcasts</button>
            </div>
          )}
        </section>
      </main>
      <footer className="border-t border-stone-200 dark:border-stone-800">
        <div className="mx-auto max-w-6xl px-5 py-7 text-xs leading-6 text-stone-500 sm:px-8 dark:text-stone-400">
          <p className="font-semibold text-stone-700 dark:text-stone-300">Made for discovery. Built with imagination.</p>
          <p>All podcasts and hosts are fictional sample content. This catalog is a demo only; audio playback is not available.</p>
        </div>
      </footer>
    </div>
  );
}
