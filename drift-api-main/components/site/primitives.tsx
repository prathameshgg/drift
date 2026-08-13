'use client';

import { cn } from '@/lib/utils';
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  type Variants,
} from 'framer-motion';
import { useRef } from 'react';

/* ---------- Reveal ---------- */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  once = true,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Stagger ---------- */
export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export function StaggerGroup({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      variants={staggerContainer}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Section heading ---------- */
export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  align = 'center',
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
  align?: 'center' | 'left';
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        align === 'center' && 'items-center text-center',
        className
      )}
    >
      {eyebrow && (
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-glow" />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl text-balance">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.1}>
          <p
            className={cn(
              'max-w-2xl text-base text-muted-foreground sm:text-lg leading-relaxed',
              align === 'center' && 'mx-auto'
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}

/* ---------- Glow card ---------- */
export function GlowCard({
  children,
  className,
  glow = 'primary',
}: {
  children: React.ReactNode;
  className?: string;
  glow?: 'primary' | 'blue' | 'none';
}) {
  return (
    <div
      className={cn(
        'group relative rounded-2xl glass-panel p-6 transition-all duration-500 hover:border-primary/40',
        glow === 'primary' &&
          'hover:shadow-[0_0_50px_-12px_hsl(174_72%_51%/0.35)]',
        glow === 'blue' && 'hover:shadow-[0_0_50px_-12px_hsl(199_80%_58%/0.35)]',
        className
      )}
    >
      {glow !== 'none' && (
        <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <div
            className={cn(
              'absolute -inset-px rounded-2xl bg-gradient-to-br opacity-20 blur-xl',
              glow === 'primary'
                ? 'from-primary/40 to-transparent'
                : 'from-chart-2/40 to-transparent'
            )}
          />
        </div>
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/* ---------- Parallax layer ---------- */
export function Parallax({
  children,
  className,
  speed = 0.3,
}: {
  children: React.ReactNode;
  className?: string;
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [speed * 100, -speed * 100]);
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

/* ---------- Marquee ---------- */
export function Marquee({
  children,
  className,
  reverse = false,
}: {
  children: React.ReactNode;
  className?: string;
  reverse?: boolean;
}) {
  return (
    <div className={cn('flex overflow-hidden mask-fade-x', className)}>
      <div
        className={cn(
          'flex shrink-0',
          reverse ? 'animate-marquee-rev' : 'animate-marquee'
        )}
      >
        {children}
        {children}
      </div>
    </div>
  );
}

/* ---------- Aurora background ---------- */
export function Aurora({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden',
        className
      )}
    >
      <div className="absolute -top-1/3 left-1/2 h-[60vh] w-[60vh] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px] animate-pulse-glow" />
      <div className="absolute top-1/4 -right-20 h-[40vh] w-[40vh] rounded-full bg-chart-2/10 blur-[100px] animate-float" />
      <div className="absolute bottom-0 -left-20 h-[40vh] w-[40vh] rounded-full bg-accent/10 blur-[100px] animate-float" style={{ animationDelay: '2s' }} />
    </div>
  );
}
