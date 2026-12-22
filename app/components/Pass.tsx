import { event } from "../lib/event";

/** The seminar pass. It fills in as the visitor answers the form. */
export default function Pass({ name, going, starting }: { name?: string; going?: string; starting?: string }) {
  const rows = [
    { label: "Going to", value: going || "Somewhere new" },
    { label: "Starting", value: starting || "When you're ready" },
  ];
  return (
    <div className="grid grid-cols-[1fr_auto] text-white">
      <div className="flyer min-w-0 p-5 sm:p-8">
        <p className="text-lg font-medium text-mint">{event.seriesName}</p>
        <p
          className={`mt-10 line-clamp-3 min-h-[2.1em] text-4xl font-bold leading-[1.05] tracking-[-0.04em] [overflow-wrap:anywhere] sm:text-5xl ${
            name ? "" : "text-white/40"
          }`}
        >
          {name || "Your name here"}
        </p>
        <dl className="mt-8 grid grid-cols-2 gap-3 sm:gap-5">
          {rows.map((row) => (
            <div key={row.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-0.5 text-sm text-white/70">{row.label}</dt>
              <dd className="text-[15px] font-semibold sm:text-lg leading-snug">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      {/* Tear-off stub */}
      <div className="flex w-[5.5rem] flex-col justify-between border-l-2 border-dashed border-forest bg-sun p-4 text-forest sm:w-32 sm:p-5">
        <p className="font-bold leading-none tracking-[-0.04em]">
          <span className="block text-5xl sm:text-6xl">30</span>
          <span className="mt-1 block text-2xl sm:text-3xl">Jan</span>
        </p>
        <p className="font-semibold leading-snug">
          11:00 AM
          <br />
          WAT
          <br />
          Zoom
        </p>
      </div>
    </div>
  );
}
