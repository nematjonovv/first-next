import { BASE_URL } from "@/constants/urls";
import { IPosts } from "@/shared/types/posts.type";
import { IProduct } from "@/shared/types/products.type";
import Link from "next/link";

async function Products() {
  const res = await fetch(`${BASE_URL}/products`);
  const data: IProduct[] = await res.json();

  return (
    <div className="min-h-screen flex flex-wrap justify-center gap-8 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 px-10 py-16">
      {data?.slice(0, 10).map((product, i) => (
        <div
          className="w-72 h-96 rounded-3xl bg-slate-900/60 text-slate-100 shadow-2xl ring-1 ring-white/10 overflow-hidden transition-transform duration-300 hover:-translate-y-1"
          key={i}
        >
          <img
            className="h-1/2 w-full object-contain bg-slate-900/70 p-4"
            src={product.images[0]}
          />
          <div className="h-1/2">
            <div className="h-10 px-4 w-full bg-white/5 flex items-center justify-between">
              <div className="space-x-5 flex items-center text-slate-400">
                <i className="bi bi-heart cursor-pointer hover:text-rose-200 transition-colors"></i>
                <i className="bi bi-bag-plus cursor-pointer hover:text-emerald-200 transition-colors"></i>
              </div>
              <Link
                href={`/products/${product.id}`}
                className="text-[11px] uppercase tracking-[0.25em] text-slate-300 hover:text-white transition-colors"
              >
                Read more
              </Link>
            </div>
            <div className="p-4">
              <p className="mb-2 text-[15px] font-semibold line-clamp-2">
                {product.title}
              </p>
              <p className="text-[12px] text-slate-400">
                {product.price}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Products;
