import useScrollProgress from "../../hooks/useScrollProgress.js";

/** Every character fades from 20% to 100% opacity as you scroll. */
export default function RevealText({ text, className = "" }) {
  const [ref, p] = useScrollProgress(0.85, 0.3);
  const words = text.split(" ");
  const total = text.length;
  let n = 0;
  return (
    <p ref={ref} className={`reveal ${className}`}>
      {words.map((w, wi) => (
        <span className="reveal__word" key={wi}>
          {[...w].map((c, ci) => {
            const i = n++;
            const t = Math.min(1, Math.max(0, p * total * 1.25 - i));
            return <span key={ci} style={{ opacity: 0.2 + 0.8 * t }}>{c}</span>;
          })}
          {(n++, " ")}
        </span>
      ))}
    </p>
  );
}
