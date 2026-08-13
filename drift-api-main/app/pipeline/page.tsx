'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GitBranch,
  FileCode2,
  GitCompare,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Terminal,
  Eye,
  Activity,
  Cpu,
} from 'lucide-react';
import { Reveal } from '@/components/site/primitives';
import { PageHero } from '@/components/site/page-hero';
import { cn } from '@/lib/utils';

const steps = [
  {
    id: 0,
    icon: GitBranch,
    title: 'Pull request opened',
    desc: 'A developer pushes a change to the API. DRIFT listens for the PR event via your CI provider.',
    detail: 'Trigger: pull_request on main\nSource: feature/order-amount-string\nContract: openapi.yaml (modified)',
    status: 'complete',
  },
  {
    id: 1,
    icon: FileCode2,
    title: 'Contract extracted',
    desc: 'DRIFT parses the modified contract into its unified intermediate representation.',
    detail: 'Parsed: openapi.yaml → 247 paths, 1,842 schemas\nFormat: OpenAPI 3.1.0\nIR nodes: 4,291\nParse time: 42ms',
    status: 'complete',
  },
  {
    id: 2,
    icon: GitCompare,
    title: 'Semantic diff computed',
    desc: 'The Rust core computes a field-level, type-aware diff against the base contract.',
    detail: 'Changes detected: 3\n  • Order.amount: integer → string  [BREAKING]\n  • Order.currency: added            [COMPATIBLE]\n  • /orders/{id} description updated [COSMETIC]\nDiff time: 118ms',
    status: 'complete',
  },
  {
    id: 3,
    icon: ShieldCheck,
    title: 'Breaking changes flagged',
    desc: 'The consumer graph identifies which downstream services are impacted.',
    detail: 'Impacted consumers: 3\n  • payments-svc    (reads Order.amount)\n  • billing-svc     (reads Order.amount)\n  • analytics-svc   (reads Order.amount)\nVerdict: BLOCK MERGE',
    status: 'block',
  },
  {
    id: 4,
    icon: CheckCircle2,
    title: 'Merge gated',
    desc: 'The PR is blocked with a precise, reviewable comment linking the exact breaking field.',
    detail: 'Status: merge_blocked\nComment posted to PR #842\nAction required: fix Order.amount or update consumers\nRe-run: drift check --fix',
    status: 'complete',
  },
];

const metrics = [
  { icon: Cpu, label: 'Core latency', value: '118ms' },
  { icon: Activity, label: 'Changes found', value: '3' },
  { icon: ShieldCheck, label: 'Breaking', value: '1' },
  { icon: Eye, label: 'Consumers hit', value: '3' },
];

export default function PipelinePage() {
  const [active, setActive] = useState(0);
  const current = steps[active];

  return (
    <>
      <PageHero
        eyebrow="Interactive Pipeline"
        title={
          <>
            Watch a contract <span className="gradient-text">flow through DRIFT.</span>
          </>
        }
        description="Step through a real regression analysis — from PR trigger to merge gate. Each stage shows exactly what the engine sees and decides."
      />

      <section className="section-pad relative">
        <div className="container-max">
          {/* Step selector */}
          <div className="mb-12 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {steps.map((step, i) => (
              <button
                key={step.id}
                onClick={() => setActive(i)}
                className={cn(
                  'group flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all',
                  active === i
                    ? 'border-primary/50 bg-primary/10 text-foreground glow-sm'
                    : 'border-border bg-secondary/30 text-muted-foreground hover:border-primary/30 hover:text-foreground'
                )}
              >
                <step.icon className={cn('h-4 w-4', active === i && 'text-primary')} />
                <span className="hidden sm:inline">{step.title}</span>
                <span className="sm:hidden">0{i + 1}</span>
              </button>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
            {/* Detail panel */}
            <Reveal>
              <div className="glass-panel rounded-2xl p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          'flex h-12 w-12 items-center justify-center rounded-xl ring-1',
                          current.status === 'block'
                            ? 'bg-destructive/10 text-destructive ring-destructive/30'
                            : 'bg-primary/10 text-primary ring-primary/20'
                        )}
                      >
                        <current.icon className="h-6 w-6" />
                      </div>
                      <div>
                        <span className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                          Stage 0{current.id + 1} / 05
                        </span>
                        <h3 className="font-display text-xl font-semibold tracking-tight">
                          {current.title}
                        </h3>
                      </div>
                    </div>
                    <p className="mt-5 text-base text-muted-foreground leading-relaxed">
                      {current.desc}
                    </p>
                    <div className="mt-6 rounded-xl border border-border bg-background/60 p-4">
                      <div className="mb-2 flex items-center gap-2">
                        <Terminal className="h-3.5 w-3.5 text-primary" />
                        <span className="font-mono text-xs text-muted-foreground">
                          drift pipeline
                        </span>
                      </div>
                      <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-foreground/90">
                        {current.detail}
                      </pre>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-6 flex items-center justify-between">
                  <button
                    onClick={() => setActive((a) => Math.max(0, a - 1))}
                    disabled={active === 0}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-secondary/40 px-4 py-2 text-sm font-medium text-muted-foreground transition-all hover:text-foreground disabled:opacity-40"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => setActive((a) => Math.min(steps.length - 1, a + 1))}
                    disabled={active === steps.length - 1}
                    className="group inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-all hover:shadow-[0_0_24px_-4px_hsl(174_72%_51%/0.5)] disabled:opacity-40"
                  >
                    Next
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </Reveal>

            {/* Visual flow */}
            <Reveal delay={0.1}>
              <div className="glass-panel rounded-2xl p-8">
                <div className="mb-6 flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold">Pipeline flow</h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    live trace
                  </span>
                </div>
                <div className="space-y-3">
                  {steps.map((step, i) => (
                    <div
                      key={step.id}
                      onClick={() => setActive(i)}
                      className={cn(
                        'flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition-all',
                        active === i
                          ? 'border-primary/40 bg-primary/5'
                          : 'border-border bg-secondary/20 hover:border-primary/20'
                      )}
                    >
                      <div
                        className={cn(
                          'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-all',
                          i <= active
                            ? 'bg-primary/15 text-primary ring-1 ring-primary/30'
                            : 'bg-secondary/40 text-muted-foreground'
                        )}
                      >
                        <step.icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <p className={cn(
                          'text-sm font-medium transition-colors',
                          i <= active ? 'text-foreground' : 'text-muted-foreground'
                        )}>
                          {step.title}
                        </p>
                      </div>
                      {i <= active && (
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                      )}
                      {i < steps.length - 1 && (
                        <span className="absolute" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Metrics */}
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {metrics.map((m, i) => (
              <Reveal key={m.label} delay={i * 0.06}>
                <div className="glass-panel rounded-xl p-5 text-center">
                  <m.icon className="mx-auto h-5 w-5 text-primary" />
                  <p className="mt-3 font-display text-2xl font-semibold">
                    {m.value}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{m.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
