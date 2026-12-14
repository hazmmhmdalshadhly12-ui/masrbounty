import type { Metadata } from 'next';
import Link from 'next/link';
import { cookies } from 'next/headers';
import {
  Bug,
  Building2,
  CheckCircle2,
  Eye,
  FileText,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  Target,
  UserCheck,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { PageHero } from '@/components/layout/page-hero';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { getFounderContact } from '@/config/founder';
import { aboutContent, type AboutIconKey } from './content';
import { SITE_URL } from '@/lib/site-url';
import type { Locale } from '@/types/index';

/* Locale is resolved from the same cookie the root layout uses (mb-locale). */
async function getLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  return cookieStore.get('mb-locale')?.value === 'en' ? 'en' : 'ar';
}

export async function generateMetadata(): Promise<Metadata> {
  return {
    // absolute → bypasses the root "%s | MasrBounty" template.
    title: { absolute: 'About MasrBounty | Egyptian Cybersecurity Platform' },
    description:
      'Learn about MasrBounty — the Egyptian bug bounty platform connecting security researchers and organizations through authorized, structured vulnerability disclosure programs.',
    alternates: { canonical: '/about' },
    openGraph: {
      title: 'About MasrBounty | Egyptian Cybersecurity Platform',
      description:
        'MasrBounty connects security researchers and organizations through authorized bug bounty programs — declared scope, clear rules, and fair rewards.',
      url: '/about',
      type: 'website',
      siteName: 'MasrBounty',
      locale: 'ar_EG',
    },
  };
}

const icons: Record<AboutIconKey, LucideIcon> = {
  bug: Bug,
  building: Building2,
  fileText: FileText,
  eye: Eye,
  target: Target,
  shield: ShieldCheck,
  check: CheckCircle2,
  userCheck: UserCheck,
  refresh: RefreshCw,
  users: Users,
};

/** Consistent light-background section heading (kicker + title + optional lead). */
function SectionHead({ kicker, title, lead }: { kicker: string; title: string; lead?: string }) {
  return (
    <div>
      <p className="kicker text-amber-600 dark:text-amber-400">{kicker}</p>
      <h2 className="mt-3 text-2xl font-black md:text-3xl">{title}</h2>
      {lead ? (
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{lead}</p>
      ) : null}
    </div>
  );
}

function IconChip({ Icon }: { Icon: LucideIcon }) {
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-amber-400 shadow-card dark:bg-amber-400 dark:text-navy-900">
      <Icon className="h-5 w-5" aria-hidden="true" />
    </span>
  );
}

export default async function AboutPage() {
  const locale = await getLocale();
  const c = aboutContent[locale];
  const founderContact = getFounderContact();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About MasrBounty',
    url: `${SITE_URL}/about`,
    inLanguage: locale === 'ar' ? 'ar-EG' : 'en',
    isPartOf: { '@type': 'WebSite', name: 'MasrBounty', url: SITE_URL },
    about: {
      '@type': 'Organization',
      name: 'MasrBounty',
      url: SITE_URL,
      description: 'Egyptian Bug Bounty Platform — Authorized security testing only',
      sameAs: ['https://x.com/masrbounty', 'https://linkedin.com/company/masrbounty'],
      founder: {
        '@type': 'Person',
        name: 'Hazem El Shazly',
        jobTitle: 'Founder & Platform Director',
      },
      ...(founderContact
        ? {
            contactPoint: {
              '@type': 'ContactPoint',
              telephone: founderContact.display,
              contactType: 'customer support',
            },
          }
        : {}),
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1 — Hero */}
      <PageHero kicker={c.hero.kicker} title={c.hero.title} desc={c.hero.desc}>
        <Button
          asChild
          size="lg"
          className="bg-amber-400 font-bold text-navy-900 shadow-gold hover:bg-amber-300"
        >
          <Link href={c.hero.primary.href}>{c.hero.primary.label}</Link>
        </Button>
        <Button
          asChild
          size="lg"
          className="border border-white/25 bg-white/5 font-bold text-white hover:bg-white/10 hover:text-white"
        >
          <a href={c.hero.secondary.href}>{c.hero.secondary.label}</a>
        </Button>
      </PageHero>

      {/* 2 — About MasrBounty */}
      <section id="about" className="section-py container">
        <SectionHead kicker={c.about.kicker} title={c.about.title} />
        <div className="mt-5 max-w-3xl space-y-4">
          {c.about.paragraphs.map((p) => (
            <p key={p.slice(0, 32)} className="leading-relaxed text-muted-foreground">
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* 3 — Our Vision / Our Mission */}
      <section className="section-py container">
        <div className="grid gap-4 md:grid-cols-2">
          <Card
            id="vision"
            className="shadow-card transition-shadow duration-200 hover:shadow-lift"
          >
            <CardContent className="p-6 md:p-8">
              <IconChip Icon={Target} />
              <p className="kicker mt-4 text-amber-600 dark:text-amber-400">{c.vision.kicker}</p>
              <h3 className="mt-2 text-xl font-black">{c.vision.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{c.vision.text}</p>
            </CardContent>
          </Card>
          <Card
            id="mission"
            className="shadow-card transition-shadow duration-200 hover:shadow-lift"
          >
            <CardContent className="p-6 md:p-8">
              <IconChip Icon={ShieldCheck} />
              <p className="kicker mt-4 text-amber-600 dark:text-amber-400">{c.mission.kicker}</p>
              <h3 className="mt-2 text-xl font-black">{c.mission.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{c.mission.text}</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 4 — What We Do */}
      <section id="what-we-do" className="section-py container">
        <SectionHead kicker={c.whatWeDo.kicker} title={c.whatWeDo.title} lead={c.whatWeDo.lead} />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.whatWeDo.items.map((item) => {
            const Icon = icons[item.icon];
            return (
              <Card
                key={item.title}
                className="shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lift"
              >
                <CardContent className="p-6">
                  <IconChip Icon={Icon} />
                  <h3 className="mt-4 text-base font-black leading-snug">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* 5 — Our Values */}
      <section id="values" className="section-py container">
        <SectionHead kicker={c.values.kicker} title={c.values.title} lead={c.values.lead} />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.values.items.map((item) => {
            const Icon = icons[item.icon];
            return (
              <Card
                key={item.title}
                className="border-border/60 bg-muted/40 shadow-card transition-colors duration-200 hover:border-amber-400/50 hover:bg-muted"
              >
                <CardContent className="p-6">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/40 bg-amber-400/10 text-amber-600 dark:text-amber-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-base font-black">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* 6 — Founder */}
      <section id="founder" className="section-py container">
        <div className="relative overflow-hidden rounded-3xl border border-navy-800/60 bg-navy p-8 text-white shadow-card md:p-10">
          <div aria-hidden="true" className="bg-grid-ink pointer-events-none absolute inset-0" />
          <div
            aria-hidden="true"
            className="hairline-x pointer-events-none absolute inset-x-0 top-0 h-px"
          />
          <div className="relative flex flex-col items-center gap-7 md:flex-row md:items-start md:gap-8">
            {/* Photo placeholder — swap for the founder's photo once provided. */}
            <div
              role="img"
              aria-label={c.founder.photoAlt}
              className="flex h-28 w-28 shrink-0 items-center justify-center rounded-3xl border border-white/15 bg-white/5 text-5xl font-black text-amber-400 shadow-gold"
            >
              {c.founder.initials}
            </div>
            <div className="min-w-0 text-center md:text-start">
              <p className="kicker text-amber-400">{c.founder.kicker}</p>
              <h2 className="mt-3 text-2xl font-black md:text-3xl">{c.founder.name}</h2>
              {locale === 'ar' && (
                <p dir="ltr" className="mt-1 text-sm font-bold text-navy-100/80">
                  {c.founder.nameLatin}
                </p>
              )}
              <p
                dir="auto"
                className="mt-3 inline-flex rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-bold text-amber-300"
              >
                {c.founder.role}
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-navy-100/90">
                {c.founder.bio}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7 — Contact the Founder & Platform Director */}
      <section id="contact" className="section-py container">
        <Card className="shadow-card">
          <CardContent className="p-6 md:p-8">
            <SectionHead kicker={c.contact.kicker} title={c.contact.title} lead={c.contact.desc} />
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {founderContact ? (
                <>
                  <Button asChild className="font-bold">
                    <a href={founderContact.whatsappHref} target="_blank" rel="noopener noreferrer">
                      <MessageCircle aria-hidden="true" />
                      <span dir="auto">{c.contact.whatsappLabel}</span>
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="font-bold">
                    <a href={founderContact.telHref}>
                      <span dir="ltr">
                        {c.contact.callLabel} — {founderContact.display}
                      </span>
                    </a>
                  </Button>
                </>
              ) : null}
              <Button
                asChild
                variant={founderContact ? 'outline' : 'default'}
                className="font-bold"
              >
                <Link href="/contact">
                  <span dir="auto">{c.contact.directLabel}</span>
                </Link>
              </Button>
            </div>
            {!founderContact && (
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                {c.contact.hiddenNote}
              </p>
            )}
          </CardContent>
        </Card>
      </section>

      {/* 8 — Final CTA */}
      <section className="relative mt-4 overflow-hidden border-t border-navy-800/60 bg-navy text-white">
        <div aria-hidden="true" className="bg-grid-ink pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="hairline-x pointer-events-none absolute inset-x-0 top-0 h-px"
        />
        <div className="container relative flex flex-col items-center gap-4 py-14 text-center md:py-16">
          <h2 className="max-w-2xl text-2xl font-black leading-snug md:text-3xl">
            {c.finalCta.title}
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-navy-100/90 md:text-base">
            {c.finalCta.desc}
          </p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-amber-400 font-bold text-navy-900 shadow-gold hover:bg-amber-300"
            >
              <Link href={c.finalCta.researcher.href}>{c.finalCta.researcher.label}</Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="border border-white/25 bg-white/5 font-bold text-white hover:bg-white/10 hover:text-white"
            >
              <Link href={c.finalCta.organization.href}>{c.finalCta.organization.label}</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
