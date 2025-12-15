export default function SearchPage({ input, setInput, onRun }) {
    return (
      <div className="min-h-screen bg-[#f4f6fa] flex flex-col justify-center items-center px-4 text-zinc-800">
        <header className="absolute top-4 left-6 text-xl font-bold">NewsFlash Pipeline</header>
  
        <div className="w-full max-w-xl bg-white p-6 rounded-xl shadow-lg border border-zinc-200">
          <h2 className="text-2xl font-semibold text-center mb-2">Discover Knowledge with AI</h2>
          <p className="text-sm text-zinc-500 text-center mb-6">
            Enter a topic to generate insights, analysis, and flashcards.
          </p>
  
          <label className="text-sm font-medium block mb-1">Search Topic</label>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g., AI, Climate Change, Sports"
            className="w-full px-4 py-2 border border-zinc-300 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-teal-400"
          />
          <button
            onClick={onRun}
            className="w-full bg-teal-500 hover:bg-teal-400 text-white py-2 rounded-md font-medium"
          >
            ⚡ Run Full Pipeline
          </button>
        </div>
  
        <footer className="absolute bottom-4 text-xs text-zinc-400">
          © 2024 NewsFlash Pipeline. Powered by AI.
        </footer>
      </div>
    );
  }
  