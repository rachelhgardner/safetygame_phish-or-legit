import { useRef } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useTransform,
  type PanInfo,
} from "framer-motion";
import { Mail, ShieldAlert, ShieldCheck } from "lucide-react";
import type { Email } from "@/data/emails";

const SWIPE_THRESHOLD = 110;
const FLING_DISTANCE = 640;

interface Props {
  email: Email;
  onSwipe: (dir: "left" | "right") => void;
}

export function EmailCard({ email, onSwipe }: Props) {
  const x = useMotionValue(0);
  const flung = useRef(false);

  const scamOpacity = useTransform(x, [-150, -35], [1, 0]);
  const legitOpacity = useTransform(x, [35, 150], [0, 1]);
  const scamScale = useTransform(x, [-150, -35], [1.08, 0.7]);
  const legitScale = useTransform(x, [35, 150], [0.7, 1.08]);
  const tilt = useTransform(x, [-220, 0, 220], [-9, -1, 9]);

  const fling = (dir: "left" | "right") => {
    if (flung.current) return;
    flung.current = true;
    animate(x, dir === "left" ? -FLING_DISTANCE : FLING_DISTANCE, {
      duration: 0.3,
      ease: [0.22, 1, 0.36, 1],
      onComplete: () => onSwipe(dir),
    });
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    const offset = info.offset.x;
    const velocity = info.velocity.x;
    const pastThreshold = Math.abs(offset) > SWIPE_THRESHOLD;
    const flicked = Math.abs(velocity) > 650;

    if (pastThreshold || flicked) {
      fling(offset > 0 || velocity > 0 ? "right" : "left");
    } else {
      animate(x, 0, { type: "spring", stiffness: 320, damping: 26 });
    }
  };

  return (
    <motion.div
      key={email.id}
      drag="x"
      dragConstraints={{ left: -140, right: 140 }}
      dragElastic={0.7}
      dragMomentum={false}
      onDragEnd={handleDragEnd}
      style={{ x, rotate: tilt }}
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.96 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className="sticker-lg relative flex h-full w-full cursor-grab touch-pan-y flex-col overflow-hidden rounded-[2rem] bg-card p-6 active:cursor-grabbing sm:p-7"
    >
      {/* Rubber-stamp verdicts, revealed by the drag */}
      <motion.div
        style={{ opacity: scamOpacity, scale: scamScale }}
        className="pointer-events-none absolute left-3 top-5 z-10 -rotate-[14deg]"
      >
        <div className="sticker flex items-center gap-2 rounded-2xl bg-[color:var(--color-danger)] px-4 py-2">
          <ShieldAlert className="h-6 w-6 text-[color:var(--color-danger-foreground)]" strokeWidth={2.75} />
          <span className="font-display text-2xl font-black tracking-tight text-[color:var(--color-danger-foreground)]">
            SCAM
          </span>
        </div>
      </motion.div>

      <motion.div
        style={{ opacity: legitOpacity, scale: legitScale }}
        className="pointer-events-none absolute right-3 top-5 z-10 rotate-[14deg]"
      >
        <div className="sticker flex items-center gap-2 rounded-2xl bg-[color:var(--color-success)] px-4 py-2">
          <ShieldCheck className="h-6 w-6 text-[color:var(--color-success-foreground)]" strokeWidth={2.75} />
          <span className="font-display text-2xl font-black tracking-tight text-[color:var(--color-success-foreground)]">
            LEGIT
          </span>
        </div>
      </motion.div>

      {/* Envelope header */}
      <div className="flex items-start gap-3 border-b-[3px] border-dashed border-[color:var(--color-border)] pb-4">
        <div className="sticker-sm flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[color:var(--color-butter)]">
          <Mail className="h-5 w-5" strokeWidth={2.5} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate font-bold text-foreground">{email.from}</div>
          <div className="truncate font-mono text-xs text-muted-foreground">&lt;{email.fromAddress}&gt;</div>
        </div>
      </div>

      <h3 className="mt-5 font-display text-2xl font-black leading-tight text-foreground sm:text-[1.7rem]">
        {email.subject}
      </h3>

      <div className="mt-4 flex-1 overflow-auto whitespace-pre-line text-sm leading-relaxed text-muted-foreground sm:text-base">
        {email.body}
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 font-hand text-lg text-[color:var(--color-grape)]">
        <span className="flex items-center gap-1">
          <ShieldAlert className="h-4 w-4" strokeWidth={2.5} /> drag left
        </span>
        <span className="opacity-60">↔</span>
        <span className="flex items-center gap-1">
          drag right <ShieldCheck className="h-4 w-4" strokeWidth={2.5} />
        </span>
      </div>
    </motion.div>
  );
}
