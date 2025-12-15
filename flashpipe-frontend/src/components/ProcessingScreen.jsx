export default function ProcessingScreen() {
  return (
    <div className="min-h-screen bg-[#f4f6fa] flex flex-col justify-center items-center text-zinc-700 px-4">
      {/* Loader Animation */}
      <div className="relative w-20 h-20 mb-8">
        <div className="absolute inset-0 rounded-full border-4 border-teal-400 border-t-transparent animate-spin-slow blur-sm opacity-30"></div>
        <div className="absolute inset-0 rounded-full border-4 border-teal-500 border-t-transparent animate-spin-slow"></div>
        <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-teal-400 rounded-full -translate-x-1/2 -translate-y-1/2 shadow-md" />
      </div>

      <h2 className="text-xl font-semibold mb-2">Processing Your Request</h2>
      <p className="text-sm text-zinc-500">AI is generating insights for you...</p>
    </div>
  );
}
