import Image from "next/image";

export default function Logo() {
  return (
    <Image
      src="/images/edu-consult-logo-white.png"
      alt="Pikinic Educational Consult"
      width={211}
      height={56}
      unoptimized
      className="h-10 w-auto"
    />
  );
}
