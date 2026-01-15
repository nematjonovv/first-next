"use client";

import { useRouter } from "next/navigation";

function ButtonBack() {
  const router = useRouter();
  return (
    <button
      className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-slate-300 transition-colors hover:text-white"
      onClick={() => router.back()}
    >
      <i className="bi bi-arrow-bar-left text-base"></i>
      Back to products
    </button>
  );
}

export default ButtonBack;
