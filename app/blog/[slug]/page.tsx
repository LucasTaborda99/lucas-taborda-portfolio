import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { blogPosts } from "@/lib/blog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  return post ? { title: `${post.title} – Lucas Taborda`, description: post.summary } : {};
}

function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split("`").map((part, i) =>
        i % 2 ? (
          <code key={i} className="rounded bg-secondary px-1.5 py-0.5 text-[0.9em]">
            {part}
          </code>
        ) : (
          part
        ),
      )}
    </>
  );
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <main className="mx-auto max-w-3xl px-6 py-12 sm:px-10 lg:py-16">
      <Link href="/#blog" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" aria-hidden /> Back to blog
      </Link>

      <article className="mt-8">
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">
            {post.readTime}
          </span>

          <span className="text-sm text-muted-foreground">·</span>

          <time className="text-sm text-muted-foreground" dateTime={post.date}>
            {new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
              timeZone: "UTC",
            })}
          </time>
        </div>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          {post.title}
        </h1>

        <div className="mt-10 space-y-5 text-lg leading-relaxed">
          {post.blocks.map((b, i) => {
            if (b.type === "h2") {
              return (
                <h2 key={i} className="pt-6 font-[family-name:var(--font-display)] text-2xl font-semibold">
                  {b.text}
                </h2>
              );
            }
            if (b.type === "p") {
              return (
                <p key={i}>
                  <Inline text={b.text} />
                </p>
              );
            }
            if (b.type === "list") {
              return (
                <ul key={i} className="list-disc space-y-2 pl-6">
                  {b.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            }
            return (
              <pre key={i} className="overflow-x-auto rounded-xl bg-foreground p-4 text-sm leading-relaxed text-background">
                <code>{b.code}</code>
              </pre>
            );
          })}
        </div>
      </article>
    </main>
  );
}