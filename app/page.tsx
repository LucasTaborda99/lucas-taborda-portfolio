import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sidebar } from "@/components/sidebar";
import { courses, experiences, posts, projects } from "@/lib/data";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-16 py-8 first:pt-0 lg:py-10">
      <h2 className="mb-8 font-[family-name:var(--font-display)] text-2xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function Stack({ items }: { items: string[] }) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {items.map((s) => (
        <Badge key={s} variant="secondary">{s}</Badge>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12 sm:px-10 lg:flex lg:gap-20 lg:py-0">
      <Sidebar />

      <main className="min-w-0 flex-1 pt-12 lg:ml-[28rem] lg:py-16">
        <Section id="experience" title="Experience">
          <ol className="space-y-8 border-l pl-6">
            {experiences.map((e) => (
              <li key={e.role + e.company} className="relative">
                <span className="absolute -left-[1.85rem] top-2 size-2.5 rounded-full bg-primary" aria-hidden />
                <p className="text-sm text-muted-foreground">{e.period}</p>
                <h3 className="font-semibold">{e.role} · {e.company}</h3>
                <div className="mt-3 max-w-prose space-y-4 text-muted-foreground">
                  {e.description.split("\n\n").map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
                <Stack items={e.stack} />
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((p) => (
              <Card key={p.title}>
                <CardHeader>
                  <CardTitle>{p.title}</CardTitle>
                  <CardDescription>{p.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Stack items={p.stack} />
                  <div className="mt-4 flex gap-4 text-sm font-medium">
                    <a href={p.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                      Repository <ArrowUpRight className="size-4" aria-hidden />
                    </a>
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                        Live site <ArrowUpRight className="size-4" aria-hidden />
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="blog" title="Blog">
          <ul className="divide-y">
            {posts.map((p) => (
              <li key={p.title}>
                <a href={p.href} className="group block py-5 first:pt-0">
                  <div className="flex items-center gap-3 mt-4">
                    <span className="text-sm text-muted-foreground">{p.readTime}</span>
                    <span className="text-sm text-muted-foreground">·</span>
                    <time
                      className="text-sm text-muted-foreground"
                      dateTime={p.date}
                    >
                      {new Date(`${p.date}T12:00:00`).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </time>
                  </div>
                  <h3 className="mt-1 font-semibold group-hover:underline">{p.title}</h3>
                  <p className="mt-1 max-w-prose text-muted-foreground">{p.summary}</p>
                </a>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="courses" title="Courses">
          <ul className="space-y-4">
            {courses.map((c) => (
            <li
              key={c.title}
              className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
            >
              <div className="min-w-0">
                <p className="font-medium">{c.title}</p>
                <p className="text-sm text-muted-foreground">{c.school}</p>
              </div>
              <span className="text-sm text-muted-foreground sm:shrink-0">
                {c.year}
              </span>
            </li>
            ))}
          </ul>
        </Section>
      </main>
    </div>
  );
}
