import { motion } from "framer-motion";
import { Trophy, RotateCcw } from "lucide-react";

interface Props {
  score: number;
  total: number;
  onRestart: () => void;
}

export function ScoreCard({ score, total, onRestart }: Props) {
  const pct = total === 0 ? 0 : score / total;
  const title = pct === 1 ? "Master Detective!" : pct >= 0.6 ? "Sharp Eye!" : "Keep training!";
  const emoji = pct === 1 ? "🕵️‍♀️" : pct >= 0.6 ? "👀" : "🔍";
  const blurb = pct === 1
    ? "Flawless. Scammers hate you."
    : pct >= 0.6
    ? "Solid instincts. A few sneaky ones got past."
    : "The scammers are crafty — review the tells and try again.";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
      className="sticker-lg absolute inset-0 flex flex-col items-center justify-center rounded-[2rem] bg-card p-8 text-center"
    >
      <div className="sticker flex h-24 w-24 items-center justify-center rounded-full bg-[color:var(--color-butter)] animate-float">
        <Trophy className="h-12 w-12" strokeWidth={2.5} />
      </div>

      <div className="mt-4 text-5xl">{emoji}</div>
      <h2 className="mt-2 font-display text-4xl font-black">{title}</h2>

      <div className="sticker mt-4 rounded-3xl bg-[color:var(--color-mint)] px-6 py-3">
        <div className="font-display text-6xl font-black leading-none">
          {score}<span className="text-3xl opacity-60">/{total}</span>
        </div>
      </div>

      <p className="mt-4 max-w-xs font-hand text-2xl text-[color:var(--color-grape)]">{blurb}</p>

      <motion.button
        whileHover={{ scale: 1.05, rotate: -2 }}
        whileTap={{ scale: 0.95, rotate: 2 }}
        onClick={onRestart}
        className="sticker mt-6 inline-flex items-center gap-2 rounded-2xl bg-primary px-6 py-4 font-display text-xl font-black text-primary-foreground"
      >
        <RotateCcw className="h-5 w-5" strokeWidth={2.75} /> Play again
      </motion.button>
    </motion.div>
  );
}
