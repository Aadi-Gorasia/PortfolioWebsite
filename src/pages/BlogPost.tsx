import { lazy, Suspense, useMemo, type ComponentPropsWithoutRef, type ComponentType, type LazyExoticComponent } from "react";
import { useParams, Link } from "react-router-dom";
import { getBlogPosts } from "@/lib/blog-utils";

const MDXComponents = {
  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2
      className="text-2xl md:text-4xl font-bold mt-12 md:mt-16 mb-6 md:mb-8 text-[#F3EFE6] border-l-4 border-[#D6B97A] pl-4 md:pl-6 uppercase tracking-tighter"
      {...props} 
    />
  ),
  p: (props: ComponentPropsWithoutRef<"p">) => <p className="text-base md:text-xl leading-7 md:leading-relaxed mb-6 md:mb-8 text-[#A1A1AA] font-light" {...props} />,
  code: (props: ComponentPropsWithoutRef<"code">) => (
    <code className="bg-white/5 px-1 text-[#D6B97A] font-mono text-sm" {...props} />
  ),
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote className="my-8 border-l-2 border-[#D6B97A] py-2 pl-5 text-xl italic text-[#F3EFE6] md:my-12 md:pl-8 md:text-2xl">
      {props.children}
    </blockquote>
  ),
  img: (props: ComponentPropsWithoutRef<"img">) => (
    <div className="my-12 overflow-hidden border-y border-[#F3EFE6]/10">
      <img
        loading="lazy"
        decoding="async"
        className="w-full"
        {...props} 
      />
    </div>
  ),
};

type MdxContentProps = { components?: typeof MDXComponents };
const mdxModules = import.meta.glob<{ default: ComponentType<MdxContentProps> }>("../content/blog/*.mdx");
const mdxPages: Record<string, LazyExoticComponent<ComponentType<MdxContentProps>>> = Object.fromEntries(
  Object.entries(mdxModules).map(([path, importer]) => [path, lazy(importer)])
);

export default function BlogPost() {
  const { slug } = useParams();
  const posts = useMemo(() => getBlogPosts(), []);
  const post = posts.find((p) => p.slug === slug);

  const Content = slug ? mdxPages[`../content/blog/${slug}.mdx`] : undefined;

  if (!post || !Content) return <main className="site-wrap writing-page"><h1>Post not found</h1><Link className="studio-link" to="/blog">Back to writing ↗</Link></main>;

  return (
    <main className="site-wrap writing-page">
      <header className="writing-article-header">
        <div>
          <Link className="studio-link" to="/blog">← All writing</Link>
          <p className="studio-kicker">{post.category}</p>
          <h1>{post.title}</h1>
          <p className="writing-deck">{post.description}</p>
        </div>
        {post.coverImage && <img src={post.coverImage} alt="" decoding="async" />}
      </header>
      <div className="writing-reading-grid">
        <aside><p className="studio-kicker">Written by</p><p>Aadi Gorasia</p></aside>
        <Suspense fallback={<p role="status">Loading article…</p>}>
          <article className="writing-prose"><Content components={MDXComponents} /></article>
        </Suspense>
      </div>
      <Link className="studio-link" to="/blog">← All writing</Link>
    </main>
  );
}
