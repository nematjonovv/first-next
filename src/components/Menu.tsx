import Link from "next/link";

function Menu() {
  return (
    <nav className="flex items-center gap-6 text-xs font-medium uppercase tracking-[0.2em] text-slate-300">
      <Link className="transition-colors hover:text-white" href="/">
        Home
      </Link>
      <Link className="transition-colors hover:text-white" href="/products">
        Products
      </Link>
      <Link className="transition-colors hover:text-white" href="/contact">
        Contact
      </Link>
    </nav>
  );
}

export default Menu;
