import Image from "next/image";
import Header from "./components/Header";
import Logo from "./components/Logo";
import PartArt from "./components/PartArt";
import ReadyWord from "./components/ReadyWord";
import SeminarForm from "./components/SeminarForm";
import Socials from "./components/Socials";
import StartForm from "./components/StartForm";
import { eduConsult, event, faqs, parts, programme, whatsappHref } from "./lib/event";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: event.seriesName,
  startDate: event.startIso,
  endDate: event.endIso,
  eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  location: { "@type": "VirtualLocation", url: event.siteUrl },
  organizer: { "@type": "Organization", name: eduConsult.name, url: eduConsult.site },
  isAccessibleForFree: true,
};

const facts = [
  { label: "Date", value: event.dateShort },
  { label: "Time", value: event.timeStart },
  { label: "Venue", value: event.venue },
];

export default function Home() {
  return (
    <div id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Header />

      <main>
        <section className="flyer overflow-hidden text-white">
          <div className="mx-auto grid max-w-7xl px-5 md:px-8 lg:min-h-[min(calc(100svh-9rem),44rem)] lg:grid-cols-[1fr_auto]">
            <div className="relative z-10 flex flex-col justify-center py-12 lg:py-10">
              <h1 className="font-bold leading-[1.04]">
                <span className="sr-only">Go abroad mind, money and mission ready.</span>
                <span aria-hidden className="block tracking-[-0.05em] text-[clamp(2.5rem,12.4vw,6.5rem)] lg:text-[clamp(5.5rem,8.3vw,7.5rem)]">
                  <span className="block">Go abroad</span>
                  <span className="block whitespace-nowrap">
                    <ReadyWord /> ready.
                  </span>
                </span>
              </h1>
              <p className="mb-6 mt-7 max-w-xl text-lg leading-relaxed text-white/90 md:text-xl">
                A free 90-minute online session for students, parents and anyone planning to study abroad.
              </p>
              <StartForm />
            </div>

            {/* The flyer's portrait on its yellow block. */}
            <div className="relative -mx-5 h-72 sm:mx-0 lg:mt-0 lg:h-auto lg:w-[21rem] xl:w-[23rem]">
              <div className="absolute inset-x-0 bottom-0 top-8 bg-sun lg:top-20">
                <div className="absolute inset-0 bg-amber [clip-path:polygon(0_0,14%_0,40%_100%,0_100%)]" />
              </div>
              <Image
                src="/images/adeniyi-akitoye.webp"
                alt="Adeniyi Akitoye"
                width={900}
                height={1062}
                priority
                sizes="(min-width: 1024px) 420px, 300px"
                className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 object-cover object-top lg:h-[calc(100%-2rem)] lg:w-[112%]"
              />
              <p className="absolute bottom-0 left-0 bg-forest px-4 py-3 leading-snug">
                <span className="block font-semibold">Adeniyi Akitoye</span>
                <span className="text-[15px] text-white/80">Managing Director, Pikinic</span>
              </p>
            </div>
          </div>
        </section>

        <dl className="bg-forest text-white">
          <div className="mx-auto grid max-w-7xl grid-cols-3 px-5 md:px-8">
            {facts.map((fact) => (
              <div key={fact.label} className="border-l border-white/20 px-3 py-5 first:border-l-0 first:pl-0 sm:px-8">
                <dt className="sr-only">{fact.label}</dt>
                <dd className="font-semibold leading-snug sm:text-xl">{fact.value}</dd>
              </div>
            ))}
          </div>
        </dl>

        <section id="register" className="on-light scroll-mt-16">
          <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
            <SeminarForm />
          </div>
        </section>

        <section id="topics" className="on-light bg-mist">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
            <h2 className="max-w-3xl text-4xl font-bold leading-[1.05] md:text-6xl">
              An admission letter is not the same as being ready.
            </h2>
            <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-3 md:gap-10">
              {parts.map((part) => (
                <div key={part.title}>
                  <div className="flex items-end gap-4">
                    <PartArt title={part.title} />
                    <h3 className="whitespace-nowrap text-3xl font-bold md:text-2xl lg:text-3xl">
                      <span className="bar">{part.title}</span>
                    </h3>
                  </div>
                  <p className="mt-5 text-balance text-xl font-medium leading-snug">{part.summary}</p>
                  <ul className="mt-5 border-t border-leaf/25">
                    {part.points.map((point) => (
                      <li key={point} className="border-b border-leaf/25 py-3 text-body">
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="programme" className="bg-forest text-white">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
            <div>
              <h2 className="text-4xl font-bold leading-[1.05] md:text-6xl">90 minutes, start to finish.</h2>
              <p className="mt-6 max-w-sm text-lg leading-relaxed text-white/80">
                {event.dateLong}. All times are West Africa Time.
              </p>
            </div>
            <ol className="border-t border-white/20">
              {programme.map((item) => (
                <li key={item.time} className="grid grid-cols-[4.5rem_1fr] gap-4 border-b border-white/20 py-5 sm:grid-cols-[7rem_1fr]">
                  <span className="text-xl font-bold tabular-nums text-sun sm:text-2xl">{item.time}</span>
                  <div>
                    <h3 className="text-xl font-semibold sm:text-2xl">{item.title}</h3>
                    <p className="mt-1 text-white/75">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="questions" className="on-light">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
            <div>
              <h2 className="text-4xl font-bold leading-[1.05] md:text-6xl">Before you register</h2>
              <p className="mt-6 text-lg text-body">
                Something else?{" "}
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-leaf underline underline-offset-4 hover:text-ink"
                >
                  Ask us on WhatsApp
                </a>
              </p>
            </div>
            <div className="border-t border-line">
              {faqs.map((faq) => (
                <details key={faq.q} className="group border-b border-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold hover:text-leaf md:text-xl">
                    {faq.q}
                    <svg viewBox="0 0 20 20" className="size-5 shrink-0 group-open:rotate-45" aria-hidden>
                      <path d="M10 3v14M3 10h14" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </summary>
                  <p className="max-w-2xl pb-6 text-lg leading-relaxed text-body">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-leaf text-white">
          {/* Clouds from the second flyer. */}
          <svg viewBox="0 0 300 400" className="absolute -left-40 top-6 h-72 md:-left-24 md:h-96" aria-hidden>
            <g fill="#43c074">
              <circle cx="80" cy="130" r="92" />
              <circle cx="180" cy="215" r="92" />
              <circle cx="80" cy="290" r="92" />
            </g>
            <g fill="#b3ebcb">
              <circle cx="80" cy="112" r="92" />
              <circle cx="176" cy="197" r="92" />
              <circle cx="80" cy="272" r="92" />
            </g>
          </svg>
          <svg viewBox="0 0 300 400" className="absolute -right-44 bottom-0 h-72 md:-right-24 md:h-96" aria-hidden>
            <g fill="#43c074">
              <circle cx="215" cy="120" r="92" />
              <circle cx="112" cy="215" r="92" />
              <circle cx="215" cy="310" r="92" />
            </g>
            <g fill="#e4f2ea">
              <circle cx="225" cy="105" r="92" />
              <circle cx="122" cy="198" r="92" />
              <circle cx="225" cy="292" r="92" />
            </g>
          </svg>
          <div className="relative mx-auto max-w-3xl px-14 py-28 text-center md:py-36">
            <h2 className="text-4xl font-bold leading-[1.05] md:text-6xl">Your seat is free. Take it.</h2>
            <p className="mt-5 text-lg text-white/90">
              {event.dateLong}, {event.timeStart}
            </p>
            <a
              href="#register"
              className="mt-8 inline-flex h-14 items-center bg-sun px-8 text-lg font-semibold text-forest hover:bg-white"
            >
              Register free
            </a>
          </div>
        </section>
      </main>

      <footer className="bg-forest text-white">
        <div className="mx-auto max-w-7xl px-5 py-10 md:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <Logo />
            <Socials />
          </div>
          <div className="mt-6 flex flex-col gap-3 border-t border-white/20 pt-6 text-[15px] text-white/75 md:flex-row md:justify-between">
            <p className="max-w-md">{eduConsult.address}</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
              <a href={eduConsult.site} className="hover:text-white hover:underline">
                studyabroad.pikinic.ng
              </a>
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="hover:text-white hover:underline">
                WhatsApp {eduConsult.phone}
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
