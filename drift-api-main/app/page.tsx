'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import {
  ArrowRight,
  GitBranch,
  ShieldCheck,
  Zap,
  GitCompare,
  Eye,
  Workflow,
  Activity,
  CheckCircle2,
  Terminal,
  FileCode2,
  Boxes,
  Layers,
  Sparkles,
} from 'lucide-react';
import {
  Reveal,
  StaggerGroup,
  staggerItem,
  SectionHeading,
  GlowCard,
  Marquee,
  Aurora,
} from '@/components/site/primitives';

const HeroScene = dynamic(
  () => import('@/components/site/hero-scene').then((m) => m.HeroScene),
  { ssr: false }
);

const features = [
  {
    icon: GitCompare,
    title: 'Semantic contract diffing',
    desc: 'Compare API schemas field-by-field with type-aware, breaking-vs-compatible classification. No more guessing what a changed integer means.',
  },
  {
    icon: Workflow,
    title: 'Pipeline-native integration',
    desc: 'Drop DRIFT into any CI/CD flow — GitHub Actions, GitLab, CircleCI, Jenkins. Gate merges on real contract violations, not vibes.',
  },
  {
    icon: ShieldCheck,
    title: 'Zero false positives',
    desc: 'Our contract engine understands OpenAPI, gRPC, GraphQL and AsyncAPI. Only true breaking changes surface, tuned by your team.',
  },
  {
    icon: Zap,
    title: 'Sub-second analysis',
    desc: 'Rust-powered diffing analyzes 10k-endpoint contracts in under 800ms. Your PRs never wait on the gate.',
  },
  {
    icon: Eye,
    title: 'Visual change previews',
    desc: 'Every diff renders as a cinematic, navigable change graph. Reviewers see exactly what moved, renamed, or vanished.',
  },
  {
    icon: Activity,
    title: 'Live drift monitoring',
    desc: 'Continuously compare production traffic against your contract. Catch silent drift before an integration breaks.',
  },
];

const stats = [
  { value: '10k+', label: 'Endpoints analyzed per contract' },
  { value: '<800ms', label: 'Median diff latency' },
  { value: '99.98%', label: 'Breaking-change recall' },
  { value: '4.2B', label: 'API calls monitored monthly' },
];

const pipelineSteps = [
  { icon: GitBranch, label: 'Pull request opened', done: true },
  { icon: FileCode2, label: 'Contract extracted', done: true },
  { icon: GitCompare, label: 'Semantic diff computed', done: true },
  { icon: ShieldCheck, label: 'Breaking changes flagged', done: false },
  { icon: CheckCircle2, label: 'Merge gated', done: false },
];

const testimonials = [
  {
    quote:
      'DRIFT caught a breaking response-field rename that would have taken down three downstream services. It paid for itself in one PR.',
    author: 'Priya Nair',
    role: 'Staff Engineer, Vector',
  },
  {
    quote:
      'We replaced a 600-line custom diff script with DRIFT in an afternoon. The visual change graph alone is worth it.',
    author: 'Marcus Lee',
    role: 'Platform Lead, Lumen',
  },
  {
    quote:
      'The false-positive rate is genuinely zero. Our team trusts the gate now, which means the gate actually runs.',
    author: 'Sofia Reyes',
    role: 'Director of API, Northwind',
  },
];

const logos = ['VECTOR', 'LUMEN', 'NORTHWIND', 'KEPLER', 'ORBIT', 'HALCYON', 'TIDE', 'MERIDIAN'];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen overflow-hidden">
        <Aurora />
        <div className="pointer-events-none absolute inset-0 grid-bg mask-fade-b opacity-30" />
        <HeroScene className="pointer-events-none absolute inset-0 z-0 opacity-90" />

        <div className="container-max relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center sm:px-8">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-primary backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Contract-aware regression analysis
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 max-w-4xl font-display text-5xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-8xl text-balance"
          >
            Stop API drift
            <br />
            <span className="gradient-text">before it ships.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-2xl text-base text-muted-foreground sm:text-lg md:text-xl leading-relaxed"
          >
            DRIFT is the contract-aware regression engine that catches breaking
            API changes in your pull requests — with cinematic visual diffs and
            zero false positives.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
          >
            <Link
              href="/auth/signup"
              className="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:shadow-[0_0_40px_-6px_hsl(174_72%_51%/0.6)]"
            >
              Start free
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/40 px-6 py-3.5 text-sm font-semibold text-foreground backdrop-blur-md transition-all hover:border-primary/40 hover:bg-secondary/60"
            >
              <Terminal className="h-4 w-4 text-primary" />
              Try the live demo
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-10 flex items-center gap-6 text-xs text-muted-foreground"
          >
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" /> No credit card
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" /> 14-day Pro trial
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" /> SOC 2 Type II
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="flex h-9 w-5 items-start justify-center rounded-full border border-border p-1">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="h-1.5 w-1.5 rounded-full bg-primary"
            />
          </div>
        </motion.div>
      </section>

      {/* Logo marquee */}
      <section className="relative py-16">
        <p className="mb-8 text-center text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Trusted by API-first engineering teams
        </p>
        <Marquee className="gap-16">
          {logos.map((logo) => (
            <span
              key={logo}
              className="font-display text-2xl font-semibold tracking-widest text-muted-foreground/50 transition-colors hover:text-muted-foreground"
            >
              {logo}
            </span>
          ))}
        </Marquee>
      </section>

      {/* Features */}
      <section className="section-pad relative">
        <div className="container-max">
          <SectionHeading
            eyebrow="The platform"
            title={
              <>
                Every change, <span className="gradient-text">understood.</span>
              </>
            }
            description="DRIFT doesn't just diff text. It understands your contract — its types, its constraints, its consumers — and tells you what actually breaks."
          />
          <StaggerGroup className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <motion.div key={f.title} variants={staggerItem}>
                <GlowCard className="h-full">
                  <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold tracking-tight">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {f.desc}
                  </p>
                </GlowCard>
              </motion.div>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Pipeline preview */}
      <section className="section-pad relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 dot-bg opacity-20" />
        <div className="container-max relative">
          <SectionHeading
            eyebrow="How it works"
            title={
              <>
                From PR to gate in <span className="gradient-text">one breath.</span>
              </>
            }
            description="DRIFT reads your contract, computes the semantic diff, classifies every change, and gates the merge — all before your coffee cools."
          />
          <Reveal className="mt-16">
            <div className="glass-panel rounded-2xl p-6 sm:p-10">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                {pipelineSteps.map((step, i) => (
                  <div key={i} className="flex flex-1 items-center gap-4 lg:flex-col">
                    <div className="relative">
                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-xl border transition-all ${
                          step.done
                            ? 'border-primary/40 bg-primary/10 text-primary'
                            : 'border-border bg-secondary/40 text-muted-foreground'
                        }`}
                      >
                        <step.icon className="h-6 w-6" />
                      </div>
                      {step.done && (
                        <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-primary-foreground">
                          <CheckCircle2 className="h-3 w-3" />
                        </span>
                      )}
                    </div>
                    <div className="lg:text-center">
                      <p className="text-sm font-medium text-foreground">
                        {step.label}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {step.done ? 'Complete' : 'Blocked'}
                      </p>
                    </div>
                    {i < pipelineSteps.length - 1 && (
                      <div className="hidden h-px flex-1 bg-gradient-to-r from-border to-transparent lg:block" />
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-col items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4 sm:flex-row sm:items-center">
                <ShieldCheck className="h-5 w-5 text-destructive" />
                <p className="text-sm text-foreground">
                  <span className="font-semibold text-destructive">
                    Breaking change detected:
                  </span>{' '}
                  <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs text-primary">
                    Order.amount
                  </code>{' '}
                  changed from <code className="font-mono text-xs text-muted-foreground">integer</code> to{' '}
                  <code className="font-mono text-xs text-muted-foreground">string</code> — merge blocked.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="section-pad relative">
        <div className="container-max">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} className="text-center">
                <div className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                  <span className="gradient-text">{s.value}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-pad relative overflow-hidden">
        <Aurora />
        <div className="container-max relative">
          <SectionHeading
            eyebrow="Loved by engineers"
            title={
              <>
                The gate that <span className="gradient-text">teams trust.</span>
              </>
            }
          />
          <div className="mt-16 grid gap-5 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.author} delay={i * 0.1}>
                <GlowCard className="flex h-full flex-col">
                  <p className="flex-1 text-base text-foreground leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary/30 to-chart-2/20 text-sm font-semibold text-primary ring-1 ring-primary/20">
                      {t.author.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{t.author}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad relative">
        <div className="container-max">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl glass-panel p-10 text-center sm:p-16">
              <div className="pointer-events-none absolute -top-1/2 left-1/2 h-[80vh] w-[80vh] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]" />
              <div className="relative">
                <Layers className="mx-auto h-10 w-10 text-primary" />
                <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl text-balance">
                  Ship APIs that don't break.
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground sm:text-lg">
                  Join the teams who stopped firefighting API regressions and
                  started preventing them.
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link
                    href="/auth/signup"
                    className="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:shadow-[0_0_40px_-6px_hsl(174_72%_51%/0.6)]"
                  >
                    Start free
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/40 px-6 py-3.5 text-sm font-semibold text-foreground transition-all hover:border-primary/40"
                  >
                    Talk to sales
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
