import { socials } from "../lib/event";

const icons = {
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  TikTok: <path d="M14 3v10.5a3.5 3.5 0 1 1-3-3.46M14 3a5 5 0 0 0 5 5" />,
};

export default function Socials() {
  return (
    <ul className="flex flex-wrap gap-x-6">
      {socials.map((social) => (
        <li key={social.label}>
          <a
            href={social.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`Pikinic Edu Consult on ${social.label}`}
            className="flex min-h-11 items-center gap-2 font-medium underline-offset-4 hover:underline"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-5"
              aria-hidden
            >
              {icons[social.label]}
            </svg>
            {social.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
