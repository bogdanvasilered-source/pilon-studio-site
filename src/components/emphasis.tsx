import { Fragment } from "react";

// Headline copy marks its one italic word with asterisks: "O săptămână, în *cifre*."
// Odd segments become <em>; the true italic of the serif does the rest.
export function Emphasis({ text }: { text: string }) {
  return (
    <>
      {text.split("*").map((part, i) => (i % 2 === 1 ? <em key={i}>{part}</em> : <Fragment key={i}>{part}</Fragment>))}
    </>
  );
}
