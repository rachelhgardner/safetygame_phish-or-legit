import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import type { Email } from "@/data/emails";

interface Props {
  email: Email;
}

export function EmailCard({ email }: Props) {
  return (
    <motion.div
      key={email.id}
      initial={{ opacity: 0, y: 20, rotate: -2, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, rotate: -1, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.96 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className="sticker-lg relative flex h-full w-full flex-col overflow-hidden rounded-[2rem] bg-card p-6 sm:p-7"
    >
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
    </motion.div>
  );
}
