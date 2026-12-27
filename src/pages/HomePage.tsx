import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import { PORTFOLIO_ITEMS, STATS } from '../data/work';
import { useAnimatedCounter, useCardTilt, useScrollReveal } from '../hooks/useMotion';
import { FinalCtaBanner } from '../components/FinalCtaBanner';
import { MagneticLink } from '../components/MagneticButton';
import { HeroNotificationCards, MockWindow } from '../components/MockWindow';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { ServiceIcon } from '../components/ServiceIcon';
import { TestimonialsCarousel } from '../components/TestimonialsCarousel';

interface HomePageProps {
  onNavigate: (href: string) => void;
}

function StatCounter({ value, suffix, label, detail }: {
  value: number;
  suffix: string;
  label: string;
  detail: string;
}) {
  const { ref, count } = useAnimatedCounter(value);

  return (
    <div ref={ref} className="px-2 py-5 md:px-6 md:py-6">
      <p className="font-display text-3xl font-extrabold tracking-[-0.03em] text-white tabular-nums md:text-4xl">
        <span className="text-vk-gradient">
          {count}
          {suffix}
        </span>
      </p>
      <p className="mt-1.5 text-sm font-semibold text-white">{label}</p>
      <p className="mt-1 text-xs leading-relaxed text-zinc-400">{detail}</p>
    </div>
  );
}

function ServiceCard({
  service,
  onNavigate,
}: {
  service: (typeof SERVICES)[number];
  onNavigate: (href: string) => void;
}) {
  const tilt = useCardTilt(3.2);
  const isWide = service.featuredSpan === 'wide';

  return (
    <a
      href={`/services#${service.id}`}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        onNavigate(`/services#${service.id}`);
      }}
      {...tilt}
      className={`vk-glass vk-card-hover group flex flex-col justify-between rounded-2xl p-6 focus-visible:outline-2 focus-visible:outline-offset-2 md:p-7 ${
        isWide ? 'lg:col-span-2' : ''
      }`}
    >
      <div className="relative z-10">
        <div className="flex items-center justify-between gap-4">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-[#7C5CFF]/20 to-[#FF4D8D]/15 text-[#C8BCFF] transition-colors group-hover:text-white">
            <ServiceIcon name={service.icon} className="h-5 w-5" />
          </span>
          <span className="font-mono text-xs tabular-nums text-zinc-500">{service.index}</span>
        </div>

        <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.02em] text-white">
          {service.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">{service.shortBenefit}</p>
      </div>

      <div className="relative z-10 mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs font-medium text-zinc-400">
        <span>{service.turnaround}</span>
        <span className="inline-flex items-center gap-1 text-[#C8BCFF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white">
          Explore
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </a>
  );
}

export function HomePage({ onNavigate }: HomePageProps) {
  const servicesReveal = useScrollReveal<HTMLDivElement>();
  const workReveal = useScrollReveal<HTMLDivElement>();
  const featuredWork = PORTFOLIO_ITEMS.slice(0, 4);

  return (
    <div className="vk-page-enter">
      {/* 1. Full-screen Hero */}
      <section className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center px-5 pb-16 pt-12 md:px-8 md:pb-20 md:pt-14">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          {/* Left copy column */}
          <div className="max-w-2xl">
            <div className="vk-glass inline-flex items-center rounded-full px-4 py-1.5 text-xs font-medium text-[#D8CEFF]">
              Now onboarding brands across Delhi
            </div>

            <h1 className="mt-6 font-display text-[clamp(2.5rem,5.2vw,4.2rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-white">
              We turn your brand into a{' '}
              <span className="text-vk-gradient">growth machine.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300 md:text-lg">
              Content, search and custom software built to bring steady enquiries — crafted for
              ambitious small businesses, creators, makeup artists, nail studios, salons and spas
              across Delhi.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <MagneticLink href="/contact" onNavigate={onNavigate} variant="hero">
                <span>Get a free demo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticLink>

              <MagneticLink href="/work" onNavigate={onNavigate} variant="secondary">
                See our work
              </MagneticLink>
            </div>

            <p className="mt-8 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-zinc-400">
              <span className="whitespace-nowrap">Founded by Vinay Kumar</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span className="whitespace-nowrap">8 growth services</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span className="whitespace-nowrap">Direct WhatsApp support</span>
            </p>
          </div>

          {/* Right floating glass cards */}
          <HeroNotificationCards />
        </div>
      </section>

      {/* 2. Animated Stats Strip */}
      <section aria-label="Studio performance metrics" className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="vk-glass grid grid-cols-2 divide-x divide-y divide-white/[0.06] overflow-hidden rounded-3xl lg:grid-cols-4 lg:divide-y-0">
          {STATS.map((stat) => (
            <StatCounter
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              detail={stat.detail}
            />
          ))}
        </div>
      </section>

      {/* 3. Eight Services Grid */}
      <section className="mx-auto max-w-6xl px-5 pt-24 md:px-8 md:pt-32">
        <div
          ref={servicesReveal}
          className="vk-reveal flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#B7A4FF]">Eight focused services</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-white md:text-4xl">
              Everything your business needs to be seen, trusted and booked
            </h2>
          </div>

          <a
            href="/services"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/services');
            }}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-sm font-semibold text-[#C8BCFF] transition-colors hover:text-white"
          >
            Full service details
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} onNavigate={onNavigate} />
          ))}
        </div>
      </section>

      {/* 4. Horizontal Scrolling Work Showcase */}
      <section className="pt-24 md:pt-32">
        <div
          ref={workReveal}
          className="vk-reveal mx-auto flex max-w-6xl flex-col gap-5 px-5 sm:flex-row sm:items-end sm:justify-between md:px-8"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#FF85B3]">Selected concepts</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-white md:text-4xl">
              Built for beauty studios, creators and local brands
            </h2>
          </div>

          <a
            href="/work"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/work');
            }}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-sm font-semibold text-[#FF85B3] transition-colors hover:text-white"
          >
            View all 6 projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="vk-scroll-x mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 md:px-8 lg:pl-[max(2rem,calc((100vw-72rem)/2+2rem))]">
          {featuredWork.map((item) => (
            <a
              key={item.id}
              href="/work"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/work');
              }}
              className="vk-glass vk-card-hover group w-[300px] shrink-0 snap-start overflow-hidden rounded-[22px] sm:w-[340px] md:w-[370px]"
            >
              <MockWindow item={item} />
              <div className="relative z-10 p-5">
                <p className="text-xs text-zinc-400">
                  {item.clientType} · {item.location}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold tracking-[-0.02em] text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs font-medium text-[#C8BCFF]">{item.outcome}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 5. Vertical Self-Drawing Process Timeline */}
      <ProcessTimeline />

      {/* 6. Testimonials Carousel */}
      <TestimonialsCarousel />

      {/* 7. Final Call to Action */}
      <FinalCtaBanner onNavigate={onNavigate} />
    </div>
  );
}
