import React, { useEffect, useState } from "react";
import clsx from "clsx";

type WordRotateProps = {
  words: string[];
  className?: string;
  intervalMs?: number;
};

export const WordRotate: React.FC<WordRotateProps> = ({
  words,
  className,
  intervalMs = 1400,
}) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!words || words.length <= 1) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % words.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [words, intervalMs]);

  if (!words || words.length === 0) return null;

  return (
    <span className={clsx("inline-block relative", className)}>
      {words.map((w, i) => (
        <span
          key={`${w}-${i}`}
          className={clsx(
            "absolute left-0 top-0 transition-opacity duration-500",
            i === index ? "opacity-100" : "opacity-0"
          )}
          aria-hidden={i !== index ? true : undefined}
        >
          {w}
        </span>
      ))}
      {/* Reserve space by rendering current word positionally */}
      <span className="invisible">{words[index]}</span>
    </span>
  );
};
