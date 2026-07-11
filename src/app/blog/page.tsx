import Link from "next/link";

const posts = [
  {
    slug: "launch-formbee",
    title: "Announcing FormBee — An Open Source Alternative to Formspree",
    excerpt: "Why I built a self-hosted form backend, how it works, and how you can deploy it in 2 minutes.",
    date: "2026-07-11",
    tags: ["open-source", "forms", "nextjs"],
  },
];

export const metadata = {
  title: "Blog — FormBee",
  description: "Updates, tutorials, and announcements about FormBee, the open-source form backend.",
};

export default function BlogPage() {
  return (
    <div className="container py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold">Blog</h1>
        <p className="mt-2 text-gray-600">Updates, tutorials, and announcements.</p>
        <div className="mt-8 space-y-6">
          {posts.map((post) => (
            <article key={post.slug} className="bg-white border rounded-xl p-6">
              <div className="flex items-center gap-3 text-sm text-gray-500 mb-2">
                <time dateTime={post.date}>{post.date}</time>
                {post.tags.map((t) => (
                  <span key={t} className="bg-gray-100 px-2 py-0.5 rounded text-xs">{t}</span>
                ))}
              </div>
              <Link href={`/blog/${post.slug}`} className="text-xl font-semibold hover:text-blue-600 transition-colors">
                {post.title}
              </Link>
              <p className="mt-2 text-gray-600">{post.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
