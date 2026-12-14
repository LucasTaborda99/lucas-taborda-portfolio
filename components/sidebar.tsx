
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "@/lib/data";

export function Sidebar() {
  return (
    <header className="lg:fixed lg:top-12 lg:w-[28rem] lg:py-0">
      <Image
        src={profile.photo}
        alt={`Foto de ${profile.name}`}
        width={480}
        height={640}
        priority
        className="mb-8 aspect-[3/4] w-52 rounded-2xl object-cover object-center ring-1 ring-border sm:w-60 lg:w-64"
      />

      <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold leading-[0.95] tracking-tight sm:text-5xl">
        {profile.name}
      </h1>

      <p className="mt-2 max-w-xs text-lg font-medium text-primary">
        {profile.role}
      </p>

      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
        {profile.bio}
      </p>

      <div className="mt-2 flex flex-wrap gap-4">
        {profile.links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium hover:text-primary hover:underline"
          >
            {link.label === "GitHub" ? (
              <FaGithub className="size-4" />
            ) : (
              <FaLinkedin className="size-4" />
            )}
            {link.label}
            <ArrowUpRight className="size-3.5" />
          </a>
        ))}
      </div>
    </header>
  );
}
