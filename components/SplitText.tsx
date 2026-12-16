import React from "react";

export type Segment = { text: string; className?: string };

/**
 * Splits text into words that rise out of a mask one after another.
 * Pass segments to style individual phrases (accent color, serif, etc).
 */
export default function SplitText({ segments }: { segments: Segment[] }) {
  let i = 0;
  return (
    <>
      {segments.map((seg, s) =>
        seg.text
          .split(" ")
          .filter(Boolean)
          .map((word, w) => {
            const idx = i++;
            return (
              <React.Fragment key={`${s}-${w}`}>
                <span className="split-word">
                  <span className={seg.className} style={{ ["--i" as string]: idx } as React.CSSProperties}>
                    {word}
                  </span>
                </span>{" "}
              </React.Fragment>
            );
          })
      )}
    </>
  );
}
