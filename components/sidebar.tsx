import Image from "next/image";
import { profile } from "@/lib/data";

export function Sidebar() {
  return (
    <header className="lg:sticky lg:top-0 lg:w-[22rem] lg:shrink-0 lg:self-start lg:py-12">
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
      <p className="mt-4 max-w-xs text-lg font-medium text-primary">{profile.role}</p>
    </header>
  );
}