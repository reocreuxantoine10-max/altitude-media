import { useLayoutEffect, useRef, useState } from "react";

export default function TypewriterLines({ text }) {
  const containerRef = useRef(null);
  const measureRef = useRef(null);
  const [lines, setLines] = useState([]);
  const words = text.split(" ").map((word, index, allWords) =>
    `${index === 0 ? "“" : ""}${word}${index === allWords.length - 1 ? "”" : ""}`
  );

  useLayoutEffect(() => {
    const measure = () => {
      const groupedLines = [];
      let previousTop = null;

      [...measureRef.current.children].forEach((word) => {
        if (word.offsetTop !== previousTop) groupedLines.push([]);
        groupedLines[groupedLines.length - 1].push(word.textContent.trim());
        previousTop = word.offsetTop;
      });

      setLines(groupedLines.map((line) => line.join(" ")));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [text]);

  return <span ref={containerRef} className="relative block min-w-0 w-full max-w-full" aria-label={`“${text}”`}>
    <span ref={measureRef} aria-hidden="true" className="invisible absolute inset-x-0 top-0 break-words">
      {words.map((word, index) => <span key={`${index}-${word}`}>{word}{index < words.length - 1 ? " " : ""}</span>)}
    </span>
    {lines.map((line, index) => <span
      key={`${index}-${line}`}
      aria-hidden="true"
      className="testimonial-typewriter-line block max-w-full break-words"
      style={{ animationDelay: `${index * 112}ms` }}
    >
      {line}
    </span>)}
  </span>;
}