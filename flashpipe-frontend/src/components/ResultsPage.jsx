import ResultCard from "./ResultCard";

export default function ResultsPage({ topic = "Mumbai", cards = [], onNewSearch }) {
  return (
    <div className="min-h-screen bg-[#f4f6fa] text-zinc-800 px-6 pb-12">
      <header className="max-w-7xl mx-auto py-6 flex flex-col sm:flex-row justify-between items-center">
        <h1 className="text-2xl font-bold tracking-tight">NewsFlash Pipeline</h1>
        <div className="flex gap-3 mt-4 sm:mt-0">
          <button className="bg-white border border-zinc-300 hover:bg-zinc-100 text-sm px-4 py-2 rounded-xl shadow">
            🕘 Past Searches
          </button>
          <button onClick={onNewSearch} className="bg-teal-500 hover:bg-teal-400 text-white text-sm px-4 py-2 rounded-xl shadow">
            ➕ New Search
          </button>
        </div>
      </header>

      <section className="max-w-7xl mx-auto mb-8">
        <h2 className="text-3xl font-semibold">
          Results for <span className="text-teal-500">"{topic}"</span>
        </h2>
        <p className="text-zinc-500 mt-1 text-sm">{cards.length} insights generated</p>
      </section>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="bg-white p-5 rounded-xl shadow border border-zinc-200 h-fit">
          <h4 className="text-sm font-medium mb-2">🔍 Filter Results</h4>
          <input
            className="w-full border border-zinc-300 px-3 py-2 rounded text-sm outline-none focus:ring-2 ring-teal-400"
            placeholder="Search within results..."
          />
          <p className="text-xs text-zinc-500 mt-2">Showing 8/8 results</p>
        </aside>

        <section className="lg:col-span-3 space-y-6">
          {cards.map((card, idx) => (
            <ResultCard key={idx} data={card} />
          ))}
        </section>
      </main>

      <footer className="mt-16 text-xs text-zinc-500 text-center">
        © 2024 NewsFlash Pipeline. Crafted with care.
      </footer>
    </div>
  );
}
