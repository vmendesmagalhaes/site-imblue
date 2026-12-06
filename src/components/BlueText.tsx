import { Fragment } from "react";

interface BlueTextProps {
  text: string;
  highlightClassName?: string;
  extraPattern?: RegExp;
}

const DEFAULT_PATTERN = /\b(blue softwares?|economia azul|blue economy|blue|azul)\b/gi;

export const BlueText = ({
  text,
  highlightClassName = "text-primary font-semibold",
  extraPattern,
}: BlueTextProps) => {
  const combinedSource = extraPattern
    ? `(?:${DEFAULT_PATTERN.source})|(?:${extraPattern.source})`
    : DEFAULT_PATTERN.source;
  const splitter = new RegExp(`(${combinedSource})`, "gi");
  const matcher = new RegExp(`^(?:${combinedSource})$`, "i");

  const parts = text.split(splitter);

  return (
    <>
      {parts.map((part, index) => {
        if (!part) return null;
        return matcher.test(part) ? (
          <span key={index} className={highlightClassName}>
            {part}
          </span>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        );
      })}
    </>
  );
};
