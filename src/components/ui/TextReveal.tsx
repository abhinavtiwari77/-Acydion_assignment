import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface TextRevealProps {
  children: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  duration?: number;
  stagger?: number;
  splitBy?: "word" | "char";
  once?: boolean;
}

const ease = [0.19, 1, 0.22, 1] as const;

/** Splits text into word/char spans and reveals them with a clip-path 
 * animation. The text itself is always readable by screen readers. */
export function TextReveal({
  children,
  className,
  as: Tag = "p",
  delay = 0,
  duration = 0.65,
  stagger = 0.06,
  splitBy = "word",
  once = true,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once, margin: "-10%" });

  const tokens = splitBy === "word"
    ? children.split(" ").map((w, i, arr) => i < arr.length - 1 ? w + "\u00A0" : w)
    : children.split("");

  return (
    <Tag
      // @ts-expect-error — dynamic tag
      ref={ref}
      className={className}
      aria-label={children}
    >
      {tokens.map((token, i) => (
        <span key={i} className="word-clip" aria-hidden="true">
          <motion.span
            style={{ display: "inline-block" }}
            initial={{ y: "110%", opacity: 0 }}
            animate={isInView ? { y: "0%", opacity: 1 } : { y: "110%", opacity: 0 }}
            transition={{
              duration,
              delay: delay + i * stagger,
              ease,
            }}
          >
            {token}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Inline version — for use inside paragraphs where you want reveal
 *  without a block-level wrapper. */
export function TextRevealInline({
  children,
  className,
  delay = 0,
  stagger = 0.05,
  once = true,
}: Omit<TextRevealProps, "as" | "splitBy">) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once, margin: "-10%" });
  const words = children.split(" ").map((w, i, arr) => i < arr.length - 1 ? w + "\u00A0" : w);

  return (
    <span ref={ref} className={className} aria-label={children}>
      {words.map((word, i) => (
        <span key={i} className="word-clip" aria-hidden="true">
          <motion.span
            style={{ display: "inline-block" }}
            initial={{ y: "110%", opacity: 0 }}
            animate={isInView ? { y: "0%", opacity: 1 } : { y: "110%", opacity: 0 }}
            transition={{ duration: 0.6, delay: delay + i * stagger, ease }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
