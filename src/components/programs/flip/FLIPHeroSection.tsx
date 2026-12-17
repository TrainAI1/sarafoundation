import { Button } from "@/components/ui/button";
import { Users, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import womenTechLeaders from "@/assets/women-tech-leaders.jpg";
import { usePageContent } from "@/hooks/usePageContent";
import { assetUrl } from "@/lib/assetUrl";

export function FLIPHeroSection() {
  const { data: c } = usePageContent("programs-flip", {
    badge: "Female Learning & Inclusion Pathway",
    hero_headline: "Creating More Inclusive Access to Digital Learning for Women",
    hero_description:
      "FLIP creates targeted opportunities for women where barriers or underrepresentation in tech " +
      "learning have been identified. Through mentoring, structured learning, practical projects, " +
      "supportive communities and access support where available, participants build knowledge, " +
      "confidence and participation. FLIP includes our six-week tailored programme for women " +
      "interested in technology, alongside fellowship, mentorship, workshop and community activities.",
    hero_image: "",
    apply_cta_label: "Apply to FLIP",
    explore_cta_label: "Explore Our Initiatives",
    stats: [
      { value: "57", label: "Women across fellowship & mentorship" },
      { value: "93", label: "FLIP Conference 1.0 attendees" },
      { value: "108", label: "Recorded workshop attendances" },
      { value: "6", label: "African countries" },
    ],
  });

  const heroImage = c.hero_image ? assetUrl(c.hero_image) : womenTechLeaders;
  const stats = c.stats as { value: string; label: string }[];

  return (
    <section className="pt-24 md:pt-32 pb-12 md:pb-20 bg-accent relative overflow-hidden">
      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="px-4 lg:px-0">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/80 mb-6">
              <Users className="w-3 h-3 md:w-4 md:h-4 text-primary-foreground" />
              {c.badge}
            </span>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight">
              {c.hero_headline}
            </h1>
            <p className="text-base md:text-xl text-white/70 leading-relaxed mb-6 md:mb-8">
              {c.hero_description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
              <Button variant="hero" size="lg" className="group" asChild>
                <Link to="/programs/flip/apply">
                  {c.apply_cta_label}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button variant="heroSecondary" size="lg" asChild>
                <Link to="#initiatives">{c.explore_cta_label}</Link>
              </Button>
            </div>
          </div>

          <div className="relative mx-4 lg:mx-0">
            <div className="rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl relative">
              <img
                src={heroImage}
                alt="Women taking part in a FLIP learning and mentoring session"
                className="w-full h-72 md:h-[27rem] object-contain"
                onError={(e) => {
                  e.currentTarget.src = womenTechLeaders;
                }}
              />
              <div className="absolute inset-x-3 bottom-3 rounded-xl bg-accent/90 backdrop-blur-md p-4 md:p-5">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center border-r border-accent-foreground/20 even:border-r-0 md:even:border-r md:last:border-r-0 px-1">
                    <div className="text-xl md:text-2xl font-bold font-display text-accent-foreground mb-1">{stat.value}</div>
                    <div className="text-accent-foreground/70 text-[10px] md:text-xs">{stat.label}</div>
                  </div>
                ))}
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
