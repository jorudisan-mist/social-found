export default function Home() {
  return (
    <main className="min-h-screen flex flex-col" style={{background: "linear-gradient(135deg, #2d1b69 0%, #c2185b 50%, #ff6f00 100%)"}}>

      {/* Header */}
      <header className="flex justify-between items-center px-6 py-6">
        <span className="text-xl font-bold tracking-tight text-white">
          Social <span className="text-yellow-300">Found</span>
        </span>
        <button className="text-sm border border-white/40 text-white px-4 py-2 rounded-full hover:bg-white/20 transition-colors">
          Sign up
        </button>
      </header>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-16 gap-6">
        <span className="text-6xl">🍻</span>
        <h1 className="text-4xl md:text-5xl font-bold leading-tight text-white max-w-xl">
          Find people.<br />
          <span className="text-yellow-300">Find the bar.</span>
        </h1>
        <p className="text-white/80 text-lg max-w-md">
          Every day, a secret bar somewhere in Barcelona.
          A group of strangers. A set of clues.
          You just have to show up.
        </p>
        <button className="mt-2 bg-yellow-300 hover:bg-yellow-400 transition-colors text-zinc-900 font-bold px-8 py-3 rounded-full text-lg shadow-lg">
          {"I'm in for today ->"}
        </button>
      </section>

      {/* Features */}
      <section className="px-6 pb-16 max-w-4xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { emoji: "🗺️", title: "A clue, not an address", desc: "Each person gets a different hint. Put them together to find the bar." },
            { emoji: "🍸", title: "Curated bars only", desc: "Hidden gems with history. No chains, no tourist traps." },
            { emoji: "⭐", title: "Karma system", desc: "Show up, be cool, earn reputation. The community takes care of itself." },
          ].map(({ emoji, title, desc }) => (
            <div key={title} className="bg-white/15 backdrop-blur-sm rounded-2xl p-6 flex flex-col gap-3 border border-white/20">
              <span className="text-3xl">{emoji}</span>
              <h3 className="font-semibold text-lg text-white">{title}</h3>
              <p className="text-white/70 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-white/40 text-sm pb-8">
        Barcelona - 2026 - Social Found
      </footer>

    </main>
  );
}