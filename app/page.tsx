export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white flex flex-col">

      {/* Header */}
      <header className="flex justify-between items-center px-8 py-6">
        <span className="text-xl font-bold tracking-tight">
          Social <span className="text-red-500">Found</span>
        </span>
        <button className="text-sm border border-zinc-700 px-4 py-2 rounded-full hover:border-red-500 hover:text-red-500 transition-colors">
          Sign up
        </button>
      </header>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center flex-1 text-center px-6 py-24 gap-6">
        <span className="text-5xl">🍻</span>
        <h1 className="text-5xl font-bold leading-tight max-w-xl">
          Find people.<br />
          <span className="text-red-500">Find the bar.</span>
        </h1>
        <p className="text-zinc-400 text-lg max-w-md">
          Every day, a secret bar somewhere in Barcelona. 
          A group of strangers. A set of clues. 
          You just have to show up.
        </p>
        <button className="mt-4 bg-red-500 hover:bg-red-600 transition-colors text-white font-semibold px-8 py-3 rounded-full text-lg">
          I'm in for today →
        </button>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 px-8 pb-24 max-w-4xl mx-auto w-full">
        {[
          { emoji: "🗺️", title: "A clue, not an address", desc: "Each person gets a different hint. Put them together to find the bar." },
          { emoji: "🍸", title: "Curated bars only", desc: "Hidden gems with history. No chains, no tourist traps." },
          { emoji: "⭐", title: "Karma system", desc: "Show up, be cool, earn reputation. The community takes care of itself." },
        ].map(({ emoji, title, desc }) => (
          <div key={title} className="bg-zinc-900 rounded-2xl p-6 flex flex-col gap-3 border border-zinc-800">
            <span className="text-3xl">{emoji}</span>
            <h3 className="font-semibold text-lg">{title}</h3>
            <p className="text-zinc-400 text-sm">{desc}</p>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="text-center text-zinc-600 text-sm pb-8">
        Barcelona · 2026 · Social Found
      </footer>

    </main>
  );
}