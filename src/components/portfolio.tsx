import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { content, localePath, otherLocale } from "@/content";
import { profile } from "@/content/profile";
import type { Locale } from "@/content/types";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 border-t py-16">
      <h2 className="mb-8 text-2xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

export function Portfolio({ locale }: { locale: Locale }) {
  const t = content[locale];
  const other = otherLocale[locale];

  return (
    <>
      <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-4xl items-center gap-4 px-4">
          <a href="#top" className="font-semibold">
            {profile.name}
          </a>
          <nav className="ml-auto hidden gap-4 text-sm text-muted-foreground sm:flex">
            {Object.entries(t.nav).map(([id, label]) => (
              <a key={id} href={`#${id}`} className="hover:text-foreground">
                {label}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1 sm:ml-0">
            <Link href={localePath[other]} hrefLang={other} className={buttonVariants({ variant: "ghost" })}>
              {t.ui.otherLanguage}
            </Link>
            <ThemeToggle label={t.ui.toggleTheme} />
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-4xl px-4">
        <div className="py-24">
          <p className="font-mono text-sm text-primary">{t.hero.greeting}</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-balance sm:text-6xl">{t.hero.headline}</h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">{t.hero.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className={buttonVariants({ size: "lg" })}>
              {t.hero.cta}
              <ArrowDown />
            </a>
            <a href={profile.github} className={buttonVariants({ size: "lg", variant: "outline" })}>
              GitHub
              <ArrowUpRight />
            </a>
          </div>
        </div>

        <Section id="about" title={t.about.title}>
          <div className="max-w-2xl space-y-4 text-muted-foreground">
            {t.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Section>

        <Section id="skills" title={t.skills.title}>
          <dl className="grid gap-6 sm:grid-cols-2">
            {t.skills.groups.map((group) => (
              <div key={group.name}>
                <dt className="mb-3 text-sm font-medium">{group.name}</dt>
                <dd className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Badge key={item} variant="secondary">
                      {item}
                    </Badge>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="projects" title={t.projects.title}>
          <div className="grid gap-4 sm:grid-cols-2">
            {t.projects.items.map((project) => (
              <Card key={project.id} className={project.status === "soon" ? "border border-dashed ring-0" : undefined}>
                <CardHeader>
                  <CardTitle>
                    <h3>{project.title}</h3>
                  </CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto flex flex-wrap items-center gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                  {project.status === "soon" && <Badge>{t.projects.soon}</Badge>}
                  {project.href && (
                    <a href={project.href} className={buttonVariants({ variant: "link", className: "ml-auto px-0" })}>
                      {t.projects.view}
                      <ArrowUpRight />
                    </a>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="build" title={t.build.title}>
          <dl className="grid gap-6 sm:grid-cols-2">
            {t.build.points.map((point) => (
              <div key={point.name} className="border-l-2 border-primary pl-4">
                <dt className="font-medium">{point.name}</dt>
                <dd className="mt-1 text-sm text-muted-foreground">{point.detail}</dd>
              </div>
            ))}
          </dl>
        </Section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center gap-4 px-4 py-8 text-sm text-muted-foreground">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span className="ml-auto">{t.footer.contact}:</span>
          {profile.email && (
            <a href={`mailto:${profile.email}`} className="hover:text-foreground">
              Email
            </a>
          )}
          <a href={profile.github} className="hover:text-foreground">
            GitHub
          </a>
        </div>
      </footer>
    </>
  );
}
