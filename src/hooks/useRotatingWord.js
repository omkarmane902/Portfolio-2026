import { useEffect, useState } from "react";

export default function useRotatingWord(words, ms = 2600) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % words.length), ms);
    return () => clearInterval(id);
  }, [words, ms]);
  return { word: words[i], tick: i };
}
