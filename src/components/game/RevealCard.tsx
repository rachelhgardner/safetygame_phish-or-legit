import { motion } from "framer-motion";
import { Sparkles, Bug } from "lucide-react";
import type { Email } from "@/data/emails";

interface Props {
  email: Email;
  correct: boolean;
  onNext: () => void;
  isLast: boolean;
}

export function RevealCard({ email, correct, onNext, isLast }: Props) {
  const accentColor = correct ? "var(--color-success)" : "var(--color-danger)";
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, rotate: -6 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="sticker-lg absolute inset-0 flex flex-col rounded-[2rem] bg-card p-6 sm:p-7"
    >
      <div
        className="sticker-sm flex items-center gap-3 self-start rounded-full px-4 py-2"
        style={{ backgroundColor: accentColor, color: "white" }}
      >
        {correct ? <Sparkles className="h-5 w-5" strokeWidth={2.5} /> : <Bug className="h-5 w-5" strokeWidth={2.5} />}
        <span className="font-display text-xl font-black">
          {correct ? "Nailed it!" : "Gotcha!"}
        </span>
      </div>

      <div
        className="sticker mt-5 rounded-2xl p-4"
        style={{ backgroundColor: email.isPhish ? "var(--color-bubblegum)" : "var(--color-mint)" }}
      >
        <div className="font-hand text-xl">the verdict…</div>
        <div className="mt-1 font-display text-2xl font-black leading-tight">
          This one was {email.isPhish ? "a SCAM 🎣" : "LEGIT ✓"}
        </div>
      </div>

      <div className="mt-5 flex-1">
        <div className="font-hand text-xl text-[color:var(--color-grape)]">here's the tell 🔍</div>
        <p className="mt-1 text-base leading-relaxed text-foreground sm:text-lg">
          {email.tell}
        </p>
      </div>

      <motion.button
        whileHover={{ scale: 1.03, rotate: -1 }}
        whileTap={{ scale: 0.95, rotate: 1 }}
        onClick={onNext}
        className="sticker mt-6 w-full rounded-2xl bg-primary px-6 py-4 font-display text-xl font-black text-primary-foreground"
      >
        {isLast ? "See my score! 🏆" : "Next email →"}
      </motion.button>
    </motion.div>
  );
}
