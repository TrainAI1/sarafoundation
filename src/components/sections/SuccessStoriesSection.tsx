import { ArrowUpRight, PlayCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ScrollAnimation } from "@/components/ui/scroll-animation";
import { usePageContent } from "@/hooks/usePageContent";
import { assetUrl } from "@/lib/assetUrl";
import { fallbackStoryThumbs, successStories, type SuccessStory } from "@/data/successStories";

// Stories are split so no video repeats across pages:
// home = first 3, donation = next 3, impact = everything after that.
const HOME_COUNT = 3;
const DONATION_COUNT = 3;

type StoryAudience = "home" | "donation" | "impact";

type SuccessStoriesSectionProps = {
  /** Anchor id so other pages can deep-link to this section (e.g. "/projects#journeys"). */
  id?: string;
  /** Show a secondary button pointing to this same section on the Our Impact page. Default true; pass false when this instance IS that page's copy, to avoid a self-referential link. */
  linkToImpact?: boolean;
  /** Which slice of the verified collection this page shows. */
  audience?: StoryAudience;
  /** Deprecated alias for audience="impact". */
  showAll?: boolean;
};

export function SuccessStoriesSection({ id, linkToImpact = true, audience, showAll = false }: SuccessStoriesSectionProps = {}) {
  const slice: StoryAudience = audience ?? (showAll ? "impact" : "home");
  const { data: c } = usePageContent("home-success-stories", {
    badge: "Featured Stories",
    headline_pre: "Real Learners.",
    headline_accent: "Real Journeys.",
    description:
      "Behind every number is a learner, mentor or community member moving forward. Explore the projects, learning experiences and personal journeys created through CAP, FLIP and EJP.",
    // Stories are omitted here because the verified collection below is the fallback.
  });

  // Use admin-saved stories when present, or fall back to the verified collection.
  const stories: SuccessStory[] = (Array.isArray(c.stories) && c.stories.length > 0)
    ? (c.stories as SuccessStory[])
    : successStories;
  // When the admin has chosen pages for at least one story, respect those choices.
  // Otherwise fall back to the positional split (home = 3, donate = 3, impact = rest).
  const hasExplicitPages = stories.some((s) => Array.isArray(s.pages) && s.pages.length > 0);
  const visibleStories = hasExplicitPages
    ? stories.filter((s) => Array.isArray(s.pages) && s.pages.includes(slice))
    : slice === "home"
      ? stories.slice(0, HOME_COUNT)
      : slice === "donation"
        ? stories.slice(HOME_COUNT, HOME_COUNT + DONATION_COUNT)
        : stories.slice(HOME_COUNT + DONATION_COUNT);

  return (
    <section id={id} className="py-16 md:py-24 bg-background">
      <div className="section-container">
        <ScrollAnimation variant="fade-up">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="section-badge mb-4">{c.badge}</span>
            <h2 className="section-title text-foreground mb-4">
              {c.headline_pre} <span className="gradient-text">{c.headline_accent}</span>
            </h2>
            <p className="section-subtitle">
              {c.description}
            </p>
          </div>
        </ScrollAnimation>

        <div className={slice === "impact" ? "grid sm:grid-cols-2 lg:grid-cols-3 gap-5" : "grid md:grid-cols-3 gap-6"}>
          {visibleStories.map((s, idx) => (
            <div
              key={`${s.name}-${idx}`}
              className="h-full"
            >
              <Card className="overflow-hidden h-full flex flex-col hover:shadow-xl transition-shadow">
                {/* Thumbnail — clicking opens the LinkedIn post */}
                {s.link ? (
                  <a
                    href={s.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.linkLabel} for ${s.name}`}
                    className="group relative aspect-[16/8] overflow-hidden flex items-center justify-center"
                  >
                    <img
                      src={s.image ? assetUrl(s.image) : fallbackStoryThumbs[s.pathway]}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-contain"
                      onError={(e) => { e.currentTarget.src = fallbackStoryThumbs[s.pathway]; }}
                    />
                    <span className="absolute inset-0 bg-black/20 group-hover:bg-black/35 transition-colors" aria-hidden="true" />
                    <span className="relative w-11 h-11 rounded-full bg-card shadow-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                      <PlayCircle className="w-6 h-6 text-primary" aria-hidden="true" />
                    </span>
                  </a>
                ) : (
                  <div className="relative aspect-[16/8] overflow-hidden flex items-center justify-center">
                    <img
                      src={s.image ? assetUrl(s.image) : fallbackStoryThumbs[s.pathway]}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-contain"
                      onError={(e) => { e.currentTarget.src = fallbackStoryThumbs[s.pathway]; }}
                    />
                    <span className="absolute inset-0 bg-black/20" aria-hidden="true" />
                    <span className="relative w-11 h-11 rounded-full bg-card/90 shadow flex items-center justify-center">
                      <PlayCircle className="w-6 h-6 text-primary" aria-hidden="true" />
                    </span>
                  </div>
                )}

                <div className="p-4 md:p-5 flex flex-col flex-1">
                  <Link
                    to={s.pathwayHref}
                    className="inline-flex self-start items-center py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary mb-2 hover:underline"
                  >
                    {s.pathway === "Foundation" ? "Foundation update" : `${s.pathway} pathway`}
                  </Link>
                  <h3 className="font-display font-bold text-base text-foreground mb-1.5 leading-snug">{s.headline}</h3>
                  <p className="text-sm text-foreground/80 leading-relaxed mb-3 flex-1">{s.summary}</p>
                  <div className="border-t pt-3">
                    <div className="font-semibold text-foreground text-sm">{s.name}</div>
                    <p className="text-xs text-muted-foreground mt-1">{s.evidence}</p>
                    {s.link && (
                      <a
                        href={s.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 py-1 text-xs font-medium text-primary mt-1.5 hover:underline"
                      >
                        <PlayCircle className="w-4 h-4" aria-hidden="true" />
                        {s.linkLabel} for {s.name}
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>

        <div className="text-center mt-10 flex flex-col sm:flex-row gap-3 justify-center">
          {linkToImpact && (
            <Button asChild variant="outline" size="lg">
              <Link to="/projects#journeys">See more stories</Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
