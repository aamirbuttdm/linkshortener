import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  BarChart3,
  Check,
  Clock3,
  Link2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { redirect } from "next/navigation";

const features = [
  {
    title: "Instant Link Creation",
    description:
      "Generate compact, shareable URLs in seconds for campaigns, product drops, or day-to-day sharing.",
    icon: Link2,
  },
  {
    title: "Reliable Analytics",
    description:
      "Track click activity over time and understand what links perform best with clear dashboard metrics.",
    icon: BarChart3,
  },
  {
    title: "Secure Access",
    description:
      "Built on Clerk authentication so your workspace and links stay protected by trusted identity flows.",
    icon: ShieldCheck,
  },
];

const steps = [
  "Create an account in one click using Clerk modal sign-up.",
  "Create and manage your short links from the dashboard.",
  "Monitor performance and optimize your most important URLs.",
];

export default async function Home() {
  const { userId } = await auth();

  if (userId) {
    redirect("/dashboard");
  }

  return (
    <main className="relative flex-1 overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top,_hsl(var(--primary)/0.16),_transparent_70%)]" />

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 pb-14 pt-14 md:px-10 md:pb-18 md:pt-18">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <Badge variant="secondary" className="gap-1.5">
            <Sparkles className="size-3" />
            Built for fast teams and creators
          </Badge>

          <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Turn long, messy links into high-performing short URLs.
          </h1>

          <p className="max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg">
            Link Shortener helps you create memorable links, keep your sharing
            workflow organized, and understand click performance from one simple
            dashboard.
          </p>

          <div className="flex w-full flex-col items-center justify-center gap-3 pt-3 sm:w-auto sm:flex-row">
            <SignUpButton mode="modal">
              <Button size="lg" className="w-full sm:w-auto">
                Start Free
              </Button>
            </SignUpButton>
            <SignInButton mode="modal">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Sign In
              </Button>
            </SignInButton>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground">
            <Clock3 className="size-3.5" />
            Go from idea to short link in under a minute.
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <Card key={feature.title} className="h-full border border-border/60 bg-card/70">
                <CardHeader>
                  <div className="mb-1 inline-flex size-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>

        <Card className="border border-border/60 bg-card/80">
          <CardHeader>
            <CardTitle>How it works</CardTitle>
            <CardDescription>
              Launch in minutes with a clean workflow designed for speed.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ol className="grid gap-3 md:grid-cols-3">
              {steps.map((step) => (
                <li
                  key={step}
                  className="flex items-start gap-2 rounded-2xl border border-border/70 bg-background/50 p-3"
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span className="text-sm text-muted-foreground">{step}</span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
