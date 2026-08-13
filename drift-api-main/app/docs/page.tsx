'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Book,
  Terminal,
  GitBranch,
  ShieldCheck,
  Code2,
  Zap,
  Search,
  ChevronRight,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import { Reveal } from '@/components/site/primitives';
import { PageHero } from '@/components/site/page-hero';
import { cn } from '@/lib/utils';

const sections = [
  {
    icon: Book,
    title: 'Getting started',
    items: ['Installation', 'Quick start', 'Your first contract', 'Configuration'],
  },
  {
    icon: GitBranch,
    title: 'CI/CD integration',
    items: ['GitHub Actions', 'GitLab CI', 'CircleCI', 'Jenkins'],
  },
  {
    icon: ShieldCheck,
    title: 'Rules & policies',
    items: ['Breaking changes', 'Compatible changes', 'Custom rules', 'Consumer graphs'],
  },
  {
    icon: Code2,
    title: 'SDK reference',
    items: ['@drift/sdk', 'CLI commands', 'REST API', 'Webhooks'],
  },
];

const quickStart = `# Install the DRIFT CLI
npm install -g @drift/cli

# Initialize in your repo
drift init --contract openapi.yaml

# Run a local diff check
drift check

# Add to GitHub Actions
drift ci --provider github`;

const ghAction = `# .github/workflows/drift.yml
name: DRIFT
on: pull_request
jobs:
  drift:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: drift/setup-action@v1
      - run: drift check --gate breaking`;

export default function DocsPage() {
  const [activeSection, setActiveSection] = useState('Getting started');
  const [activeItem, setActiveItem] = useState('Quick start');
  const [copied, setCopied] = useState<string | null>(null);

  const copy = (text: string, id: string) => {
    navigator.clipboard?.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <>
      <PageHero
        eyebrow="Documentation"
        title={
          <>
            Everything you need to <span className="gradient-text">ship safely.</span>
          </>
        }
        description="Guides, references, and recipes for integrating DRIFT into your workflow — from first install to enterprise-grade policies."
      />

      <section className="section-pad relative">
        <div className="container-max">
          {/* Search bar */}
          <Reveal>
            <div className="mb-10 flex items-center gap-3 rounded-2xl glass-panel px-5 py-4">
              <Search className="h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search the docs..."
                className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <kbd className="hidden rounded-md border border-border bg-secondary/60 px-2 py-1 font-mono text-xs text-muted-foreground sm:inline-block">
                ⌘K
              </kbd>
            </div>
          </Reveal>

          <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
            {/* Sidebar */}
            <Reveal>
              <aside className="sticky top-24 self-start">
                <nav className="space-y-6">
                  {sections.map((section) => (
                    <div key={section.title}>
                      <div className="mb-2 flex items-center gap-2 px-3">
                        <section.icon className="h-4 w-4 text-primary" />
                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
                          {section.title}
                        </span>
                      </div>
                      <div className="space-y-0.5">
                        {section.items.map((item) => (
                          <button
                            key={item}
                            onClick={() => {
                              setActiveSection(section.title);
                              setActiveItem(item);
                            }}
                            className={cn(
                              'flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors',
                              activeSection === section.title && activeItem === item
                                ? 'bg-primary/10 text-primary'
                                : 'text-muted-foreground hover:bg-secondary/40 hover:text-foreground'
                            )}
                          >
                            {item}
                            {activeSection === section.title && activeItem === item && (
                              <ChevronRight className="h-3.5 w-3.5" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </nav>
              </aside>
            </Reveal>

            {/* Content */}
            <div className="min-w-0">
              <Reveal>
                <div className="glass-panel rounded-2xl p-8">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{activeSection}</span>
                    <ChevronRight className="h-3 w-3" />
                    <span className="text-foreground">{activeItem}</span>
                  </div>

                  <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight">
                    {activeItem}
                  </h1>
                  <p className="mt-3 text-base text-muted-foreground leading-relaxed">
                    Get DRIFT running in your repository in under five minutes. Install the CLI,
                    point it at your contract, and run your first diff check.
                  </p>

                  <div className="my-6 hairline" />

                  <h2 className="font-display text-xl font-semibold">Prerequisites</h2>
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <Terminal className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      Node.js 18+ or Bun 1.1+
                    </li>
                    <li className="flex items-start gap-2">
                      <Terminal className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      An OpenAPI 3.x, gRPC, GraphQL, or AsyncAPI contract file
                    </li>
                    <li className="flex items-start gap-2">
                      <Terminal className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      A Git repository with at least one existing contract version
                    </li>
                  </ul>

                  <h2 className="mt-8 font-display text-xl font-semibold">Quick start</h2>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    Install the CLI, initialize DRIFT in your repo, and run your first check:
                  </p>

                  <div className="group relative mt-4 overflow-hidden rounded-xl border border-border bg-background/60">
                    <div className="flex items-center justify-between border-b border-border/60 px-4 py-2.5">
                      <span className="font-mono text-xs text-muted-foreground">terminal</span>
                      <button
                        onClick={() => copy(quickStart, 'qs')}
                        className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                      >
                        {copied === 'qs' ? <Check className="h-3 w-3 text-primary" /> : <Copy className="h-3 w-3" />}
                      </button>
                    </div>
                    <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-foreground/90">
                      {quickStart}
                    </pre>
                  </div>

                  <div className="mt-6 rounded-xl border border-primary/20 bg-primary/5 p-4">
                    <div className="flex items-start gap-3">
                      <Zap className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <div>
                        <p className="text-sm font-semibold text-foreground">Pro tip</p>
                        <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                          Run <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs text-primary">drift check --watch</code> during local development to get instant feedback as you edit your contract.
                        </p>
                      </div>
                    </div>
                  </div>

                  <h2 className="mt-8 font-display text-xl font-semibold">GitHub Actions</h2>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    Gate pull requests on breaking changes with a single workflow file:
                  </p>

                  <div className="group relative mt-4 overflow-hidden rounded-xl border border-border bg-background/60">
                    <div className="flex items-center justify-between border-b border-border/60 px-4 py-2.5">
                      <span className="font-mono text-xs text-muted-foreground">.github/workflows/drift.yml</span>
                      <button
                        onClick={() => copy(ghAction, 'gh')}
                        className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                      >
                        {copied === 'gh' ? <Check className="h-3 w-3 text-primary" /> : <Copy className="h-3 w-3" />}
                      </button>
                    </div>
                    <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-foreground/90">
                      {ghAction}
                    </pre>
                  </div>

                  <div className="mt-8 flex items-center justify-between rounded-xl border border-border bg-secondary/20 p-4">
                    <div className="flex items-center gap-3">
                      <Book className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-sm font-medium text-foreground">Next: Rules & policies</p>
                        <p className="text-xs text-muted-foreground">Learn how to configure breaking vs. compatible change handling.</p>
                      </div>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                  </div>
                </div>
              </Reveal>

              {/* Help cards */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  { icon: ExternalLink, title: 'API reference', desc: 'Full REST & SDK reference' },
                  { icon: Terminal, title: 'CLI guide', desc: 'Every command, explained' },
                ].map((c, i) => (
                  <Reveal key={c.title} delay={i * 0.08}>
                    <button className="group flex w-full items-center gap-4 rounded-2xl glass-panel p-5 text-left transition-all hover:border-primary/40">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <c.icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-foreground">{c.title}</p>
                        <p className="text-xs text-muted-foreground">{c.desc}</p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
                    </button>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
