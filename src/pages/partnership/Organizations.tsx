import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Building, ArrowRight, Briefcase, Landmark, Heart, CheckCircle2, Handshake, ClipboardList, HelpCircle, FileText } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { usePageContent } from "@/hooks/usePageContent";
import { assetUrl } from "@/lib/assetUrl";

import scintillaImg from "@/assets/partners/scintilla.jpg";
import familyImg from "@/assets/partners/farmily.jpg";
import alxImg from "@/assets/partners/alx.png";
import kadarabriteImg from "@/assets/partners/kadarabrite.png";
import trainaiImg from "@/assets/partners/trainai.png";
import nanaadeImg from "@/assets/partners/nanaade.png";
import platformhubImg from "@/assets/partners/platformhub.png";

const strategicPartners = [
  { name: "Scintilla Innovations", image: scintillaImg, type: "Innovation Partner" },
  { name: "Farmily", image: familyImg, type: "AgriTech Partner" },
  { name: "ALX", image: alxImg, type: "Education Partner" },
  { name: "KàdàràBrite", image: kadarabriteImg, type: "Tech Partner" },
  { name: "Train AI", image: trainaiImg, type: "EdTech Partner" },
  { name: "Nanaade", image: nanaadeImg, type: "Creative Partner" },
  { name: "Platform Hub", image: platformhubImg, type: "Community Partner" },
];

// Icon and color are visual/structural and are matched to the saved list by position — not admin-editable.
const partnerCategoryMeta = [
  { icon: Briefcase, color: "bg-primary" },
  { icon: Landmark, color: "bg-[hsl(240,80%,50%)]" },
  { icon: Heart, color: "bg-accent" },
];

const partnerCategoriesDefault = [
  {
    number: "01",
    title: "Corporates",
    benefits: "Enhanced Brand Reputation\nTalent Acquisition - Access to skilled and diverse workforce\nGain valuable market insights into the African tech market and consumer behavior\nPromote CSR in an impact-driven way empowering women\nInclusion and Innovation Boost by promoting gender-based initiatives to drive innovation and societal impact",
  },
  {
    number: "02",
    title: "Government",
    benefits: "Access to data and insights to inform policymaking related to women in tech\nSkill Development for women\nContribute to the development of the tech ecosystem and job creation to enhance economic growth\nAdvance gender equality and women's empowerment goals and promote social impact",
  },
  {
    number: "03",
    title: "Foundations",
    benefits: "Provide Resources for widened impact\nEnhance organizational capabilities through partnerships and knowledge sharing\nExpand reach and influence through collaborations with FLIP\nContribute to achieving shared goals of women's empowerment, gender equality and promote social impact",
  },
];

const partnershipProcessDefault = [
  { step: "01", title: "Reach Out", description: "Contact us to express your interest in partnering." },
  { step: "02", title: "Discovery Call", description: "We discuss your organization's goals and how we can align." },
  { step: "03", title: "Partnership Proposal", description: "We create a tailored proposal with clear objectives and KPIs." },
  { step: "04", title: "Launch & Report", description: "We execute and provide regular impact reports." },
];

const whatWeOfferDefault = [
  { title: "Co-branded Programs", description: "Joint initiatives that carry your brand alongside ours for maximum visibility." },
  { title: "Talent Pipeline", description: "Direct access to trained, vetted tech professionals from our programs." },
  { title: "Impact Reporting", description: "Quarterly reports detailing the impact of your partnership contribution." },
  { title: "Event Partnerships", description: "Speaking slots, sponsorship recognition, and networking at our events." },
  { title: "CSR Integration", description: "Structured programs that align with your corporate social responsibility goals." },
  { title: "Thought Leadership", description: "Joint publications, webinars, and speaking engagements on key topics." },
];

const faqsDefault = [
  { q: "What types of organizations can partner with you?", a: "We welcome partnerships from corporates, government agencies, foundations, NGOs, and international development organizations committed to tech talent development in Africa." },
  { q: "Is there a minimum commitment period?", a: "We recommend a 12-month partnership to achieve meaningful impact, but we can customize the duration based on your objectives." },
  { q: "How is impact measured?", a: "We track key metrics including learners trained, women supported, projects completed and continued learning journeys. Partners receive quarterly impact dashboards." },
  { q: "Can we customize the partnership?", a: "Absolutely. Every partnership is tailored to align with your organization's strategic goals and CSR objectives." },
];

export default function Organizations() {
  const { data: c } = usePageContent("partnership-organizations", {
    hero_headline: "Partner with Sara Foundation Africa",
    hero_description: "We are a non-profit organization established to promote SDG 4, SDG 5 and SDG 8 in Africa with a focus on technology and entrepreneurship.",
    partners: strategicPartners,
    what_we_offer: whatWeOfferDefault,
    partner_categories: partnerCategoriesDefault,
    process: partnershipProcessDefault,
    faqs: faqsDefault,
  });

  const whatWeOffer = c.what_we_offer as typeof whatWeOfferDefault;
  const partners = c.partners as typeof strategicPartners;
  const partnerCategories = (c.partner_categories as typeof partnerCategoriesDefault).map((item, i) => ({
    ...item,
    benefits: item.benefits.split("\n").map((b) => b.trim()).filter(Boolean),
    ...(partnerCategoryMeta[i] || partnerCategoryMeta[partnerCategoryMeta.length - 1]),
  }));
  const partnershipProcess = c.process as typeof partnershipProcessDefault;
  const faqs = c.faqs as typeof faqsDefault;

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Organization Partnerships – Sara Foundation Africa</title>
        <meta name="description" content="Partner with Sara Foundation Africa as a corporate, government, or foundation to drive tech talent development and promote diversity across Africa." />
        <link rel="canonical" href="https://sarafoundationafrica.com/partnership/organizations" />
        <meta property="og:title" content="Organization Partnerships – Sara Foundation Africa" />
        <meta property="og:description" content="Partner with Sara Foundation Africa as a corporate, government, or foundation to drive tech talent development." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://sarafoundationafrica.com/partnership/organizations" />
        <meta property="og:image" content="https://sarafoundationafrica.com/hero-students.jpg" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqs.map((f) => ({
            "@type": "Question",
            "name": f.q,
            "acceptedAnswer": { "@type": "Answer", "text": f.a },
          })),
        })}</script>
      </Helmet>
      <Navbar />
      
      {/* Hero */}
      <section className="pt-28 md:pt-32 pb-16 md:pb-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
        </div>
        <div className="section-container relative z-10">
          <div className="max-w-4xl mx-auto text-center px-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/80 mb-4 mb-6">
              <Building className="w-4 h-4 text-accent" />
              Partners & Collaborators
            </span>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight">
              {c.hero_headline}
            </h1>
            <p className="text-base md:text-xl text-white/70 leading-relaxed mb-6 md:mb-8 max-w-3xl mx-auto">
              {c.hero_description}
            </p>
            <Button variant="hero" size="lg" className="w-full sm:w-auto" asChild>
              <Link to="/contact">
                Contact Us
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Strategic Partners - Scrollable */}
      <section className="py-16 md:py-24 bg-background">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16 px-4">
            <span className="section-badge mb-4 md:mb-6">
              <Handshake className="w-4 h-4" />
              Our Partners
            </span>
            <h2 className="section-title text-foreground mb-4 md:mb-6">
              Organizations We <span className="gradient-text">Work With</span>
            </h2>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="overflow-x-auto pb-4 -mx-4 px-4">
              <div className="flex gap-4" style={{ minWidth: 'max-content' }}>
                {partners.map((partner) => (
                  <div key={partner.name} className="flex-shrink-0 w-[200px] md:w-[240px] p-4 md:p-5 rounded-xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-md transition-all text-center">
                    <div className="w-16 h-16 md:w-20 md:h-20 mx-auto rounded-xl bg-background border border-border flex items-center justify-center mb-3 overflow-hidden p-2">
                      <img src={assetUrl(partner.image)} alt={`${partner.name} logo`} className="w-full h-full object-contain" />
                    </div>
                    <p className="font-semibold text-foreground text-sm md:text-base truncate">{partner.name}</p>
                    <p className="text-muted-foreground text-xs md:text-sm">{partner.type}</p>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-center text-muted-foreground text-xs mt-3">Scroll horizontally to see all {strategicPartners.length} strategic partners →</p>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-16 md:py-24 bg-secondary/50">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16 px-4">
            <span className="section-badge mb-4 md:mb-6">
              <FileText className="w-4 h-4" />
              What We Offer
            </span>
            <h2 className="section-title text-foreground mb-4 md:mb-6">
              Partnership <span className="gradient-text">Deliverables</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {whatWeOffer.map((item) => (
              <div key={item.title} className="card-modern p-5 md:p-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display font-bold text-base md:text-lg text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Categories */}
      <section className="py-16 md:py-24 bg-background">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16 px-4">
            <span className="section-badge mb-4 md:mb-6">
              <CheckCircle2 className="w-4 h-4" />
              Partnership Tracks
            </span>
            <h2 className="section-title text-foreground mb-4 md:mb-6">
              Why You Should <span className="gradient-text">Partner with Us</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {partnerCategories.map((category) => (
              <div key={category.number} className="card-modern overflow-hidden flex flex-col">
                <div className={`p-5 md:p-6 ${category.color} text-white`}>
                  <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <category.icon className="w-6 h-6 md:w-7 md:h-7" />
                    </div>
                    <div>
                      <span className="text-white/60 text-xs md:text-sm">{category.number}</span>
                      <h3 className="font-display font-bold text-lg md:text-xl">{category.title}</h3>
                    </div>
                  </div>
                </div>

                <div className="p-5 md:p-6 flex-1">
                  <ul className="space-y-2 md:space-y-3">
                    {category.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2 md:gap-3 text-xs md:text-sm text-foreground">
                        <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 md:p-6 pt-0">
                  <Button variant="outline" className="w-full group" asChild>
                    <Link to="/contact">
                      Get Started
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24 bg-secondary/50">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16 px-4">
            <span className="section-badge mb-4 md:mb-6">
              <ClipboardList className="w-4 h-4" />
              How It Works
            </span>
            <h2 className="section-title text-foreground mb-4 md:mb-6">
              Partnership <span className="gradient-text">Process</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto">
            {partnershipProcess.map((item, index) => (
              <div key={item.step} className="relative">
                <div className="card-modern p-5 md:p-6 text-center h-full">
                  <div className="w-10 h-10 md:w-12 md:h-12 mx-auto rounded-xl bg-primary flex items-center justify-center text-white font-bold text-sm md:text-lg mb-3 md:mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-display font-bold text-sm md:text-lg text-foreground mb-1 md:mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-xs md:text-sm">{item.description}</p>
                </div>
                {index < partnershipProcess.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-background">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16 px-4">
            <span className="section-badge mb-4 md:mb-6">
              <HelpCircle className="w-4 h-4" />
              FAQ
            </span>
            <h2 className="section-title text-foreground mb-4 md:mb-6">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
          </div>

          <div className="max-w-3xl mx-auto px-4">
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, idx) => (
                <AccordionItem key={idx} value={`faq-${idx}`} className="card-modern border-none px-5 md:px-6">
                  <AccordionTrigger className="text-left text-sm md:text-base font-semibold text-foreground hover:no-underline">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm md:text-base leading-relaxed">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-primary">
        <div className="section-container text-center px-4">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 md:mb-6">
            Ready to Make an Impact Together?
          </h2>
          <p className="text-white/70 text-base md:text-lg mb-6 md:mb-8 max-w-2xl mx-auto">
            Partner with us to drive tech talent development and promote diversity in Africa's tech ecosystem.
          </p>
          <Button variant="hero" size="lg" className="w-full sm:w-auto" asChild>
            <Link to="/contact">
              Contact Our Partnership Team
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
