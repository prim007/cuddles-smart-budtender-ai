import { Link } from "react-router-dom";
import { ArrowRight, Megaphone } from "lucide-react";
import { activeSponsor } from "@/data/sponsors";
import { trackEvent } from "@/components/GoogleAnalytics";

interface SponsorSlotProps {
  /** Where the space sits, used for click tracking. */
  placement: string;
  className?: string;
}

const shell =
  "group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 sm:p-5 no-underline transition-colors hover:border-primary/50";

const SponsorSlot = ({ placement, className = "" }: SponsorSlotProps) => {
  const sponsor = activeSponsor();

  return (
    <aside aria-label="Sponsored" className={`not-prose ${className}`}>
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
        {sponsor ? "Sponsored" : "Sponsor space"}
      </p>
      {sponsor ? (
        <a
          href={sponsor.url}
          target="_blank"
          rel="sponsored nofollow noopener noreferrer"
          onClick={() => trackEvent("sponsor_click", "sponsorship", `${sponsor.name}_${placement}`)}
          className={shell}
        >
          {sponsor.image ? (
            <img
              src={sponsor.image}
              alt={`${sponsor.name} logo`}
              loading="lazy"
              className="h-14 w-14 shrink-0 rounded-xl object-cover"
            />
          ) : null}
          <span className="min-w-0 flex-1">
            <span className="block font-display font-semibold text-card-foreground">{sponsor.name}</span>
            <span className="block text-sm text-muted-foreground">{sponsor.tagline}</span>
          </span>
          <ArrowRight className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
        </a>
      ) : (
        <Link
          to="/advertise"
          onClick={() => trackEvent("sponsor_offer_click", "sponsorship", placement)}
          className={`${shell} border-dashed`}
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Megaphone className="h-5 w-5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-display font-semibold text-card-foreground">
              Your business could be here
            </span>
            <span className="block text-sm text-muted-foreground">
              Reach plant and garden readers on every Cuddles article.
            </span>
          </span>
          <span className="hidden shrink-0 items-center gap-1 text-sm font-medium text-primary sm:inline-flex">
            Advertise <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      )}
    </aside>
  );
};

export default SponsorSlot;
