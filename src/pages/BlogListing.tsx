import { useState } from "react";
import { Link } from "react-router-dom";
import { getBlogPosts } from "@/lib/blog-utils";

const posts = getBlogPosts();
const categories = [...new Set(posts.map((post) => post.category))];

export default function BlogListing() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const query = search.trim().toLowerCase();
  const results = posts.filter((post) =>
    (!category || post.category === category) &&
    [post.title, post.description, ...post.tags].some((value) => value.toLowerCase().includes(query)),
  );

  return (
    <main className="site-wrap writing-page">
      <header className="writing-masthead">
        <h1>Writing<span aria-hidden="true">.</span></h1>
        <div><p className="writing-deck">Notes from building things, and poems from elsewhere.</p>
          <a className="studio-link" href="https://palerecrite.vercel.app/">Poetry at Pale Recrite ↗</a></div>
      </header>
      {posts.length > 1 && (
        <div className="writing-filters">
          <input type="search" aria-label="Search writing" placeholder="Search writing" value={search} onChange={(event) => setSearch(event.target.value)} />
          {categories.length > 1 && <select aria-label="Filter by category" value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="">All categories</option>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>}
        </div>
      )}
      {results.map((post) => (
        <article key={post.slug}>
          <Link className={`writing-entry ${post.coverImage ? "has-image" : ""}`} to={`/blog/${post.slug}`}>
            {post.coverImage && <div className="writing-entry-media"><img src={post.coverImage} alt="" loading="lazy" decoding="async" /></div>}
            <div className="writing-entry-text">
              <p className="studio-kicker">{post.category}</p>
              <h2>{post.title}</h2>
              <p className="writing-deck">{post.description}</p>
              <span className="studio-link">Read the piece ↗</span>
            </div>
          </Link>
        </article>
      ))}
      {!results.length && <p role="status" className="writing-deck">No posts match this search.</p>}
    </main>
  );
}
