import Image from "next/image";
import Menu from "./Menu";

function Header() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between gap-6 border-b border-white/5 bg-slate-950/70 px-6 py-3 text-white backdrop-blur">
      <Image
        src="/images/nikelogo.svg"
        alt="Logo"
        width={88}
        height={88}
        className="opacity-90"
      />
      <Menu />
      <a
        href="tel: +998901234567"
        className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-emerald-200 transition-colors hover:border-emerald-300/50 hover:text-emerald-100"
      >
        ??
      </a>
    </header>
  );
}

export default Header;
