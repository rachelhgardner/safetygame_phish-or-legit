import { createFileRoute } from "@tanstack/react-router";
import { PhishGame } from "@/components/game/PhishGame";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Phish or Legit? — The Breach Follow-Up Sorter" },
      { name: "description", content: "Swipe left for scam, right for legit. A whimsical detective game about post-breach phishing emails." },
      { property: "og:title", content: "Phish or Legit?" },
      { property: "og:description", content: "Swipe through suspicious emails and become a phishing detective." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&family=Fraunces:opsz,wght@9..144,700;9..144,900&family=Plus+Jakarta+Sans:wght@500;700;800&display=swap" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen px-4 py-8 sm:py-12">
      <header className="mx-auto mb-8 max-w-md text-center">
        <div className="sticker-sm inline-block -rotate-2 rounded-full bg-[color:var(--color-bubblegum)] px-4 py-1.5 font-display text-xs font-black uppercase tracking-widest text-foreground">
          🚨 Breach drill · examples only
        </div>
        <h1 className="mt-5 font-display text-[3.5rem] font-black leading-[0.9] tracking-tight sm:text-7xl">
          <span className="inline-block -rotate-2">Phish</span>{" "}
          <span className="font-hand text-5xl font-bold text-[color:var(--color-grape)] sm:text-6xl">or</span>{" "}
          <span className="inline-block rotate-2 text-[color:var(--color-primary)]">Legit?</span>
        </h1>
        <p className="mt-4 font-hand text-2xl text-foreground">
          A breach just happened. Scammers are circling. <br/>Swipe fast — your inbox depends on it!
        </p>
      </header>

      <PhishGame />

      <footer className="mx-auto mt-12 max-w-md text-center font-hand text-lg text-muted-foreground">
        All emails are fictional. "Nimbus" is not a real company. ✨
      </footer>
    </main>
  );
}
