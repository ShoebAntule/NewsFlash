export default function ResultCard({ data }) {
    return (
      <div className="bg-white p-5 rounded-xl border border-zinc-200 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start gap-4">
          <img
            src={data.image || 'https://via.placeholder.com/120'}
            alt="Preview"
            className="w-full sm:w-48 h-32 object-cover rounded-md"
          />
          <div className="flex-1">
            <h3 className="text-lg font-semibold">{data.title}</h3>
            <p className="text-xs text-zinc-500 mt-1">{data.source} • {data.published}</p>
            <p className="mt-3 text-sm">{data.summary}</p>
  
            <div className="mt-4 border-t pt-3">
              <p className="text-sm font-medium text-teal-600">Flashcard Question:</p>
              <p className="text-sm text-blue-700 mt-1">{data.flashcard?.question}</p>
  
              <details className="mt-2">
                <summary className="cursor-pointer text-sm text-zinc-600 hover:text-zinc-800">Reveal Answer</summary>
                <p className="mt-2 text-sm text-zinc-700">{data.flashcard?.answer}</p>
              </details>
  
              <div className="mt-3 text-xs text-zinc-400">
                <span className="mr-4">Entity: {data.entity}</span>
                <span>Contact: {data.contact}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  