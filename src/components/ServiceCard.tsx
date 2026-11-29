import { Link } from "react-router-dom";
import { FiArrowUpRight, FiCode, FiLayers, FiMonitor, FiServer } from "react-icons/fi";
import type { ServicePage } from "../data/services";
import Reveal from "./Reveal";

const icons = {
  "software-development": FiCode,
  "frontend-development": FiMonitor,
  "mern-developer": FiServer,
  "full-stack-development": FiLayers,
} as const;

type ServiceCardProps = {
  service: ServicePage;
  index?: number;
};

export default function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const Icon =
    icons[service.slug as keyof typeof icons] ?? FiCode;

  return (
    <Reveal
      as="article"
      delay={index * 0.05}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface-elevated transition duration-200 hover:-translate-y-1 hover:border-accent/35 hover:shadow-card"
    >
      <Link
        to={`/services/${service.slug}`}
        className="flex h-full flex-col p-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:p-7"
        aria-label={`View ${service.title} service`}
      >
        <div className="flex items-start justify-between gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-accent transition duration-200 group-hover:border-accent/40 group-hover:bg-accent-soft">
            <Icon className="h-5 w-5" aria-hidden />
          </span>
          <FiArrowUpRight
            aria-hidden
            className="mt-1 h-5 w-5 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
          />
        </div>

        <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
          {String(index + 1).padStart(2, "0")}
        </p>

        <h2 className="mt-2 text-xl font-semibold tracking-tight text-ink transition-colors group-hover:text-accent">
          {service.title}
        </h2>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
          {service.summary}
        </p>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
          <span className="text-sm font-medium text-ink">
            {service.linkText}
          </span>
          <span className="font-mono text-xs text-muted transition-colors group-hover:text-accent">
            View
          </span>
        </div>
      </Link>
    </Reveal>
  );
}
