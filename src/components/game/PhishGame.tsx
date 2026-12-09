import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ShieldAlert, ShieldCheck } from "lucide-react";
import { EMAILS } from "@/data/emails";
import { EmailCard } from "./EmailCard";
import { RevealCard } from "./RevealCard";
import { ScoreCard } from "./ScoreCard";

type Phase = "swipe" | "reveal" | "done";

export function PhishGame() {
  const [deck, setDeck] = useState(EMAILS);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [phase, setPhase] = useState<Phase>("swipe");
  const [lastCorrect, setLastCorrect] = useState(false);
  const [shuffleKey, setShuffleKey] = useState(0);

  // Shuffle on client only to avoid SSR hydration mismatch
  useEffect(() => {
    setDeck([...EMAILS].sort(() => Math.random() - 0.5));
  }, [shuffleKey]);

  const current = deck[index];

  const handleSwipe = (dir: "left" | "right") => {
    if (!current || phase !== "swipe") return;
    const guessedPhish = dir === "left";
    const correct = guessedPhish === current.isPhish;
    if (correct) setScore((s) => s + 1);
    setLastCorrect(correct);
    setPhase("reveal");
  };

  // Arrow keys swipe the current card too
  useEffect(() => {
    if (phase !== "swipe") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handleSwipe("left");
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleSwipe("right");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, current]);

  const handleNext = () => {
    if (index + 1 >= deck.length) setPhase("done");
    else {
      setIndex((i) => i + 1);
      setPhase("swipe");
    }
  };

  const restart = () => {
    setIndex(0);
    setScore(0);
    setPhase("swipe");
    setShuffleKey((k) => k + 1);
  };

  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center">
      {/* HUD */}
      <div className="mb-5 flex w-full items-center justify-between px-1">
        <div className="sticker-sm rounded-full bg-[color:var(--color-butter)] px-4 py-1.5 font-display text-sm font-black">
          Email {Math.min(index + 1, deck.length)}<span className="opacity-50">/{deck.length}</span>
        </div>
        <div className="sticker-sm rounded-full bg-[color:var(--color-mint)] px-4 py-1.5 font-display text-sm font-black">
          Score: {score} ⭐
        </div>
      </div>

      {/* Card */}
      <div className="relative h-[34rem] w-full" key={shuffleKey}>
        <AnimatePresence mode="wait">
          {phase === "swipe" && current && (
            <EmailCard key={current.id} email={current} onSwipe={handleSwipe} />
          )}

          {phase === "reveal" && current && (
            <RevealCard
              key={`reveal-${current.id}`}
              email={current}
              correct={lastCorrect}
              onNext={handleNext}
              isLast={index + 1 >= deck.length}
            />
          )}

          {phase === "done" && (
            <ScoreCard key="score" score={score} total={deck.length} onRestart={restart} />
          )}
        </AnimatePresence>
      </div>

      {/* Action buttons */}
      {phase === "swipe" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-7 flex w-full gap-3"
        >
          <motion.button
            whileHover={{ scale: 1.05, rotate: -2 }}
            whileTap={{ scale: 0.92, rotate: 2 }}
            onClick={() => handleSwipe("left")}
            className="sticker flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[color:var(--color-danger)] px-5 py-4 font-display text-xl font-black text-[color:var(--color-danger-foreground)]"
          >
            <ShieldAlert className="h-5 w-5" strokeWidth={2.75} /> Scam!
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, rotate: 2 }}
            whileTap={{ scale: 0.92, rotate: -2 }}
            onClick={() => handleSwipe("right")}
            className="sticker flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[color:var(--color-success)] px-5 py-4 font-display text-xl font-black text-[color:var(--color-success-foreground)]"
          >
            <ShieldCheck className="h-5 w-5" strokeWidth={2.75} /> Legit!
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}
