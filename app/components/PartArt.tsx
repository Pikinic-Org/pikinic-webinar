import type { ReactNode } from "react";

const naira = (
  <path d="M-6 9V-9L6 9V-9M-10 -2.5H10M-10 2.5H10" fill="none" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="square" />
);

// Flat drawings in the flyer colours, one for each part of the seminar.
const art: Record<string, ReactNode> = {
  // A head with a calm sun inside.
  "Mind ready": (
    <>
      <path
        className="fill-forest"
        d="M27 92V75C16 67 10 55 10 42 10 21 26 6 47 6s35 14 35 33c0 4-1 6 0 9l7 12c1 2 0 4-2 4h-5v9c0 5-3 8-8 8H63v11Z"
      />
      <circle className="fill-sun" cx="45" cy="40" r="11" />
      <path
        className="stroke-sun"
        strokeWidth="4"
        d="M45 18v6M45 56v6M23 40h6M61 40h6M29.5 24.5l4.2 4.2M56.3 51.3l4.2 4.2M60.5 24.5l-4.2 4.2M33.7 51.3l-4.2 4.2"
      />
    </>
  ),
  // Naira notes and a coin.
  "Money ready": (
    <>
      <path className="fill-signal" d="M13 22 80 8l8 38-67 14Z" />
      <path className="fill-forest" d="M4 38h76v42H4Z" />
      <path className="stroke-signal" fill="none" strokeWidth="2.5" d="M10 44h64v30H10Z" />
      <g className="stroke-white" transform="translate(38 59)">
        {naira}
      </g>
      <circle className="fill-sun" cx="76" cy="74" r="18" />
      <g className="stroke-forest" transform="translate(76 74)">
        {naira}
      </g>
    </>
  ),
  // A suitcase with something growing out of it.
  "Mission ready": (
    <>
      <path className="stroke-leaf" fill="none" strokeWidth="4" d="M48 50V20" />
      <path className="fill-signal" d="M48 30C46 14 34 7 18 8c0 15 12 25 30 22Z" />
      <path className="fill-leaf" d="M48 24C49 10 60 2 76 3c1 14-10 24-28 21Z" />
      <path className="stroke-forest" fill="none" strokeWidth="5" d="M33 50V40h30v10" />
      <path className="fill-forest" d="M8 48h80v44H8Z" />
      <path className="fill-sun" d="M20 48h8v44h-8ZM68 48h8v44h-8Z" />
    </>
  ),
};

export default function PartArt({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 96 96" className="size-20 shrink-0" aria-hidden>
      {art[title]}
    </svg>
  );
}
