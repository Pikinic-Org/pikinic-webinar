import Logo from "./Logo";

const links = [
  { href: "#topics", label: "What you'll learn" },
  { href: "#programme", label: "Programme" },
  { href: "#questions", label: "Questions" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-forest text-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#top" aria-label="Pikinic Edu Consult, back to top">
          <Logo />
        </a>
        <nav aria-label="Main" className="flex items-center gap-8">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="hidden text-[15px] text-white/80 hover:text-white md:block">
              {link.label}
            </a>
          ))}
          <a
            href="#register"
            className="flex h-11 items-center bg-sun px-5 text-[15px] font-semibold text-forest hover:bg-white"
          >
            Register free
          </a>
        </nav>
      </div>
    </header>
  );
}
