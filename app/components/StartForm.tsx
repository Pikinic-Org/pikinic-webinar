"use client";

export const START_EVENT = "seminar:start";

/** The first question, asked in the hero. The name carries into the full form below. */
export default function StartForm() {
  return (
    <form
      className="flex max-w-xl flex-col gap-2 sm:flex-row sm:gap-0"
      onSubmit={(e) => {
        e.preventDefault();
        const name = String(new FormData(e.currentTarget).get("name") ?? "");
        window.dispatchEvent(new CustomEvent(START_EVENT, { detail: name }));
      }}
    >
      <label htmlFor="start-name" className="sr-only">
        Your full name
      </label>
      <input
        id="start-name"
        name="name"
        autoComplete="name"
        placeholder="Your full name"
        className="h-14 min-w-0 bg-white sm:flex-1 px-5 text-lg text-ink placeholder:text-body"
      />
      <button className="h-14 cursor-pointer whitespace-nowrap bg-sun px-7 text-lg font-semibold text-forest hover:bg-mint">
        Save my seat
      </button>
    </form>
  );
}
