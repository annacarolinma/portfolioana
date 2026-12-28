import { Fragment } from "react";

/** Text with some phrases highlighted by a lilac marker stroke. */
export default function Marked({ text, marks }: { text: string; marks: string[] }) {
  const pattern = new RegExp(`(${marks.map((m) => m.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`);
  return (
    <>
      {text.split(pattern).map((part, i) =>
        marks.includes(part) ? (
          <span key={i} className="mark">{part}</span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  );
}
