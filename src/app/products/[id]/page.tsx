import ButtonBack from "@/components/ButtonBack";
import { BASE_URL } from "@/constants/urls";
import { IPosts } from "@/shared/types/posts.type";
import { IProduct } from "@/shared/types/products.type";

type PageProps = {
  params: {
    id: string;
  };
};

async function page({ params }: PageProps) {
  const { id } = await params;
  const res = await fetch(`${BASE_URL}/products/${id}`);
  const product: IProduct = await res.json();

  console.log(product);

  return (
    <div className="min-h-screen w-full bg-slate-950 px-10 pb-16 pt-8 space-y-6">
      <ButtonBack />
      <div className="w-full flex items-center gap-10">
        <img
          className="h-[75vh] w-1/2 rounded-3xl bg-slate-900/60 object-contain p-8 shadow-xl ring-1 ring-white/10"
          src={product.images[0]}
          alt="product image"
        />
        <article className="h-[75vh] w-1/2 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 p-10 text-slate-100 shadow-2xl ring-1 ring-white/10 space-y-6">
          <h1 className="text-2xl font-semibold text-white">
            {product.title}
          </h1>

          <p className="text-slate-300 leading-relaxed">
            {product.description}
          </p>

          <ul className="space-y-2 text-slate-200">
            <li className="flex gap-2">
              <span className="text-slate-400">Price:</span>
              <span>
                {product.price} {product.currency}
              </span>
            </li>

            <li className="flex gap-2">
              <span className="text-slate-400">In stock:</span>
              <span>{product.inStock ? "Yes" : "No"}</span>
            </li>

            <li className="flex gap-2">
              <span className="text-slate-400">Rating:</span>
              <span>{product.rating}/5</span>
            </li>

            <li className="flex gap-2">
              <span className="text-slate-400">Category:</span>
              <span>{product.category}</span>
            </li>
          </ul>
        </article>
      </div>
    </div>
  );
}

export default page;
