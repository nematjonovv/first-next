import PostFetch from "./components/products";

function Posts() {
  return (
    <section className="min-h-screen w-full bg-slate-950">
      {
        <PostFetch />
      }
    </section>
  );
}

export default Posts;
