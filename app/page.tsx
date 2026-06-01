import { Button } from "@/components/ui/button";
import { ChartNoAxesColumn, Link2, ShieldCheck } from "lucide-react";
import Link from "next/link";

const features = [
  {
    title: "Fast link shortening",
    description:
      "Create clean, shareable short links in seconds for social posts, emails, and campaigns.",
    Icon: Link2,
  },
  {
    title: "Secure account access",
    description:
      "Manage your links safely with authenticated access and keep your workspace protected.",
    Icon: ShieldCheck,
  },
  {
    title: "Performance visibility",
    description:
      "Track how your links perform so you can understand engagement and optimize distribution.",
    Icon: ChartNoAxesColumn,
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-16 px-6 py-12">
      <section className="space-y-6 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-muted-foreground">
          Link Shortener
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Shorten, share, and manage links from one place.
        </h1>
        <p className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg">
          Turn long URLs into compact links that are easy to share and simple to track.
        </p>
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button size="lg" asChild>
            <Link href="#features">Explore Features</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/sign-up">Create Free Account</Link>
          </Button>
        </div>
      </section>

      <section id="features" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ title, description, Icon }) => (
          <article
            key={title}
            className="rounded-xl border border-border bg-card p-6 text-card-foreground"
          >
            <Icon className="mb-4 h-6 w-6" />
            <h2 className="text-lg font-semibold">{title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{description}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
