import { ArrowRight, Check } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/services';
import { useCardTilt, useScrollReveal } from '../hooks/useMotion';
import { FinalCtaBanner } from '../components/FinalCtaBanner';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { ServiceIcon } from '../components/ServiceIcon';

interface ServicesPageProps {
  onNavigate: (href: string) => void;
}

function DetailedServiceSection({
  service,
  onNavigate,
}: {
  service: ServiceItem;
  onNavigate: (href: string) => void;
}) {
  const tilt = useCardTilt(1.8);
  const reveal = useScrollReveal<HTMLElement>(0.1);

  return (
    <article
      id={service.id}
      ref={reveal}
      {...tilt}
      className="vk-reveal vk-glass vk-card-hover scroll-mt-28 rounded-3xl p-7 md:p-10"
    >
      <div className="relative z-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <div className="flex items-center gap-3.5">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-[#7C5CFF]/25 to-[#FF4D8D]/20 text-[#D8CEFF]">
              <ServiceIcon name={service.icon} className="h-5 w-5" />
            </span>
            <div>
              <p className="font-mono text-xs tabular-nums text-[#B7A4FF]">
                {service.index} · {service.turnaround}
              </p>
              <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-white md:text-3xl">
                {service.title}
              </h2>
            </div>
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300">
            {service.description}
          </p>

          <p className="mt-5 text-xs text-zinc-400">
            <span className="font-semibold text-zinc-200">Best for:</span> {service.idealFor}
          </p>

          <div className="mt-7">
            <a
              href={`/contact?service=${encodeURIComponent(service.id)}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/contact?service=${encodeURIComponent(service.id)}`);
              }}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white/[0.08] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-gradient-to-r hover:from-[#7C5CFF] hover:to-[#FF4D8D] focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <span>Enquire about {service.title.toLowerCase()}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="border-t border-white/[0.07] pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <h3 className="font-display text-sm font-semibold text-white">What is included</h3>
          <ul className="mt-4 space-y-3">
            {service.included.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#7C5CFF]/20 text-[#C8BCFF]">
                  <Check className="h-3 w-3" aria-hidden="true" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <div className="vk-page-enter">
      {/* Header */}
      <section className="mx-auto max-w-6xl px-5 pb-10 pt-14 md:px-8 md:pb-14 md:pt-20">
        <p className="text-sm font-medium text-[#B7A4FF]">Our capabilities</p>
        <h1 className="mt-3 max-w-3xl font-display text-[clamp(2.3rem,4.6vw,3.75rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-white">
          Eight growth services built to work{' '}
          <span className="text-vk-gradient">together.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 md:text-lg">
          Hire Vector Kina for a single reel sprint, a fast conversion website, or combine content,
          search and daily management into one reliable system for your brand.
        </p>

        {/* Quick jump anchors */}
        <nav
          aria-label="Jump to service"
          className="mt-9 flex flex-wrap gap-2"
        >
          {SERVICES.map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="vk-glass whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-[#7C5CFF]/50 hover:text-white"
            >
              {service.title}
            </a>
          ))}
        </nav>
      </section>

      {/* All 8 detailed sections */}
      <section className="mx-auto max-w-6xl space-y-6 px-5 md:px-8">
        {SERVICES.map((service) => (
          <DetailedServiceSection key={service.id} service={service} onNavigate={onNavigate} />
        ))}
      </section>

      {/* Process Timeline */}
      <ProcessTimeline />

      {/* Final CTA */}
      <FinalCtaBanner
        onNavigate={onNavigate}
        heading="Not sure which mix fits your brand?"
        subcopy="Send a quick WhatsApp message with your Instagram link or business goal, and we will recommend the simplest starting step."
      />
    </div>
  );
}
