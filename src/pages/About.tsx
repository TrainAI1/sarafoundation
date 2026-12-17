import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Target, Heart, Lightbulb, Globe, Users, Award, ArrowRight, Eye, Quote, Trophy } from "lucide-react";
import { usePageContent } from "@/hooks/usePageContent";
import { usePathwayImages } from "@/hooks/usePathwayImages";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { assetUrl } from "@/lib/assetUrl";
import communityWorkshop from "@/assets/community-workshop.jpg";
import techEntrepreneurs from "@/assets/tech-entrepreneurs.jpg";
import techConference from "@/assets/tech-conference.jpg";
import studentsLabImg from "@/assets/students-tech-lab.jpg";
import womenCoworking from "@/assets/women-coworking.jpg";
import prestigeAward from "@/assets/prestige-award.jpg";
import sarahPhoto from "@/assets/team/sarah-kalu.jpg";
import emmanuelPhoto from "@/assets/team/inem-emmanuel.jpg";
import itoroPhoto from "@/assets/team/itoro.jpg";
import tobyPhoto from "@/assets/team/toby-nwanede.jpg";
import dolapoPhoto from "@/assets/team/dolapo-dahunsi.jpg";
import fisayoPhoto from "@/assets/team/fisayo-adeyemi.jpg";
import mercyPhoto from "@/assets/team/mercy-momah.jpg";

const milestones = [
  { year: "2023", title: "Foundation Established", description: "Sara Foundation Africa was founded in London with a vision to transform tech in Africa" },
  { year: "2024", title: "CAP Cohort 1 Launch", description: "Launched CAP Tech Hub in 7 Nigerian universities, welcoming the first cohort of learners" },
  { year: "2024", title: "Pan-African Expansion", description: "Expanded to 35 universities across 8 African countries reached by CAP" },
  { year: "2025", title: "FLIP Fellowship Launch", description: "Kicked off FLIP with 21 women fellows across mentorship, workshops, and capstone projects" },
  { year: "2025", title: "Key Partnerships", description: "Secured partnerships with Scintilla, Farmily, Train AI, KàdàràBrite, Nanaade, and Platform Hub" },
  { year: "2025", title: "Prestige Award", description: "Won the London & South East England Prestige Awards 2025/26 in Leadership Development" },
];

const howWeWork = [
  { title: "Structured learning pathways", description: "Clear educational outcomes designed around the needs of the people and communities we support." },
  { title: "Mentoring and knowledge-sharing", description: "Mentoring, workshops, seminars, projects, presentations and expert sessions." },
  { title: "Practical and experiential learning", description: "Opportunities for participants to apply what they learn through projects and showcases." },
  { title: "Access support", description: "Scholarships, bursaries, subsidised places and educational assistance where funding allows." },
  { title: "Community participation", description: "Peer learning, volunteering, supportive networks and learner-led community activity." },
  { title: "Governance and oversight", description: "Trustee and board oversight of public benefit, safeguarding, finance, partnerships and international delivery." },
];

const values = [
  { icon: Lightbulb, title: "Innovation First", description: "We believe in the power of technology to transform lives and communities across Africa." },
  { icon: Users, title: "Community Driven", description: "Our strength lies in the vibrant communities we build and nurture together." },
  { icon: Heart, title: "Inclusive by Design", description: "We ensure that everyone, regardless of background, has access to opportunities in tech." },
  { icon: Globe, title: "Pan-African Vision", description: "We're building bridges across the continent to create a unified tech ecosystem." },
];

interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  photo: string;
  type: "core" | "advisor";
  affiliation?: string;
}

const defaultTeam: TeamMember[] = [
  { id: 1, type: "core", name: "Kalu Sarah", role: "Founder", bio: "Has worked with Goldman Sachs, Bloomberg, and Blackaion Capital. Also leads Train AI, an edtech platform for tech learners across Africa's $3.4B market.", photo: sarahPhoto },
  { id: 2, type: "core", name: "Inem Emmanuel", role: "Public Relations Specialist", bio: "Expanded the Foundation's reach to 6,000 Africans and hosted over 47 knowledge sessions for the Foundation.", photo: emmanuelPhoto },
  { id: 3, type: "core", name: "Itoro", role: "Program Manager", bio: "Expanded CAP to 35 universities across 8 African countries. Launched FLIP Fellowship and secured partnerships with Scintilla, Farmily, and more.", photo: itoroPhoto },
  { id: 4, type: "advisor", name: "Toby Nwanede", role: "Startup Founder", affiliation: "Scintilla Innovations", bio: "Partner at PIF; Founded Scintilla Innovations; Lead Marketing Consultant at Shoprite Nigeria.", photo: tobyPhoto },
  { id: 5, type: "advisor", name: "Ayoola Ademoye", role: "Business Strategy", affiliation: "Jisc (UK)", bio: "Over 12 years of experience; contributed to ACCA's success in Nigeria; Business Analyst at Jisc (UK).", photo: "" },
  { id: 6, type: "advisor", name: "Dolapo Dahunsi", role: "HR Leader", affiliation: "General Electric", bio: "People Operations & Immigration Specialist for West Africa at General Electric (GE); Co-founded Career Pinnacle.", photo: dolapoPhoto },
  { id: 7, type: "advisor", name: "Fisayo Adeyemi", role: "Business Analysis", affiliation: "Rayne Consults", bio: "Founder of Rayne Consults; 'The BA Influencer'; Director of Communications for IIBA Nigeria.", photo: fisayoPhoto },
  { id: 8, type: "advisor", name: "Mercy Momah", role: "PMO Consultant", affiliation: "Flour Mills of Nigeria", bio: "Head, Project Management Office at Flour Mills of Nigeria Plc. Certified PMP, Business Analyst Professional.", photo: mercyPhoto },
];

const defaultPhotoByName: Record<string, string> = {
  "kalu sarah": sarahPhoto,
  "sarah kalu": sarahPhoto,
  "inem emmanuel": emmanuelPhoto,
  "emmanuel inem": emmanuelPhoto,
  "itoro": itoroPhoto,
  "itoro inem": itoroPhoto,
  "toby nwanede": tobyPhoto,
  "dolapo dahunsi": dolapoPhoto,
  "fisayo adeyemi": fisayoPhoto,
  "mercy momah": mercyPhoto,
};

const keyInitiatives = [
  {
    title: "CAP: Community Access & Participation Pathway",
    description:
      "CAP Tech Hub helps young people from underserved and underrepresented communities access structured digital education, mentoring and practical learning. Participants build knowledge, practise new skills, work on projects, connect with peers and solve real life African problems.",
    image: studentsLabImg,
    imageAlt: "CAP learners working together during a practical learning session",
    href: "/programs/cap",
  },
  {
    title: "FLIP: Female Learning & Inclusion Pathway",
    description:
      "FLIP creates targeted opportunities for women where barriers or underrepresentation in tech learning have been identified. We close these barriers through our fellowships, workshops and conference.",
    image: womenCoworking,
    imageAlt: "Women taking part in a FLIP learning session",
    href: "/programs/flip",
  },
  {
    title: "EJP: Education Journey Pathway",
    description:
      "EJP supports continued learning through practical and experiential opportunities that complement participants' wider educational journeys. We do this through placement referrals, work readiness programmes and work exposure opportunities.",
    image: techConference,
    imageAlt: "Participants at a Sara Foundation Africa work-readiness session",
    href: "/programs/gjp",
  },
];

const countries = [
  { name: "Nigeria" },
  { name: "Ghana" },
  { name: "Kenya" },
  { name: "South Africa" },
  { name: "Uganda" },
  { name: "Zambia" },
  { name: "Togo" },
];

export default function About() {
  const { data: hero } = usePageContent("about-hero", {
    headline: "Education. Inclusion. Stronger Communities.",
    description: "Sara Foundation Africa works to widen access to tech education, digital inclusion and tech innovation by reducing barriers to participation and strengthening community capacity for young people and underserved communities in Africa.",
    hero_image: "",
  });

  const { data: story } = usePageContent("about-story", {
    paragraph1: "Sara Foundation Africa expands access to digital education and tech learning, promotes social inclusion and strengthens community capacity for young people, women and underserved communities in Africa.",
    paragraph2: "We reduce barriers to learning and participation through structured digital education, mentoring, practical projects, supportive networks, scholarships and access support, knowledge-sharing, volunteering and community activities.",
    paragraph3: "We promote Sustainable Development Goals SDG 4 (Quality Education), SDG 5 (Gender Equality), and SDG 8 (Decent Work and Economic Growth) through tech clubs and women's communities.",
    mission_text: "Empowering people through tech learning, inclusion and opportunity to build stronger communities.",
    vision_text: "An Africa where every young person, regardless of gender, background, or location, has equal access to thrive in the global tech economy.",
    story_image1: communityWorkshop,
    story_image2: techEntrepreneurs,
  });
  const storyParagraph4 = "Together our pathways reach 11 unique African countries: CAP works across 8 countries with 35+ universities represented, and FLIP works across 6. CAP, FLIP and EJP translate our charitable purposes into clear learning pathways designed around public benefit.";

  const pathwayImages = usePathwayImages();

  const { data: initiativesContent } = usePageContent("about-initiatives", {
    badge: "Key Initiatives",
    headline: "Our Learning Pathways",
    initiatives: keyInitiatives.map((i) => ({ ...i, image: "" })),
  });
  const sharedPathwayImages = [pathwayImages.CAP, pathwayImages.FLIP, pathwayImages.EJP];
  const initiatives = (initiativesContent.initiatives?.length ? initiativesContent.initiatives : keyInitiatives).map(
    (item, index) => ({
      ...keyInitiatives[index],
      ...item,
      image: item.image
        ? assetUrl(item.image)
        : sharedPathwayImages[index] || keyInitiatives[index]?.image || keyInitiatives[0].image,
    })
  );

  const { data: teamContent } = usePageContent("about-team", {
    badge: "Our Team",
    headline: "Meet Our Core Team",
    description: "Our leadership team and advisers guide programme design, partnerships and the responsible use of charitable resources.",
  });

  const { data: dbTeam } = useQuery({
    queryKey: ["team-members-page"],
    queryFn: async () => {
      const { data } = await supabase.from("pages").select("content").eq("slug", "team-members").maybeSingle();
      if (!data?.content) return null;
      const c = data.content as { members?: TeamMember[] };
      return c.members && c.members.length > 0 ? c.members : null;
    },
  });

  const rawTeam = dbTeam || defaultTeam;
  const team = rawTeam.map((m) => {
    const defaultPhoto = defaultPhotoByName[m.name.toLowerCase().trim()] || "";
    return {
      ...m,
      photo: m.photo ? assetUrl(m.photo) : defaultPhoto,
    };
  });
  const coreTeam = team.filter((m) => m.type === "core");
  const advisors = team.filter((m) => m.type === "advisor");

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>About Sara Foundation Africa | Education &amp; Inclusion</title>
        <meta name="description" content="Sara Foundation Africa widens access to tech education, digital inclusion and tech innovation by reducing barriers to participation and strengthening community capacity across Africa." />
        <link rel="canonical" href="https://sarafoundationafrica.com/about" />
        <meta property="og:title" content="About Us – Sara Foundation Africa" />
        <meta property="og:description" content="Sara Foundation Africa widens access to tech education, digital inclusion and tech innovation by reducing barriers to participation and strengthening community capacity across Africa." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://sarafoundationafrica.com/about" />
        <meta property="og:image" content="https://sarafoundationafrica.com/hero-students.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About Us – Sara Foundation Africa" />
        <meta name="twitter:description" content="Sara Foundation Africa widens access to tech education, digital inclusion and tech innovation by reducing barriers to participation and strengthening community capacity across Africa." />
        <meta name="twitter:image" content="https://sarafoundationafrica.com/hero-students.jpg" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Sara Foundation Africa",
          "url": "https://sarafoundationafrica.com",
          "logo": "https://sarafoundationafrica.com/favicon.png",
          "foundingDate": "2023",
          "description": "Sara Foundation Africa widens access to digital education and inclusion for young people and women, reaching 11 unique African countries across its pathways.",
          "sameAs": [
            "https://www.linkedin.com/company/sara-foundation/",
            "https://x.com/Sarafoundations",
            "https://www.instagram.com/sarafoundation.africa"
          ]
        })}</script>
      </Helmet>
      <Navbar />
      <main id="main-content">
      {/* Hero */}
      <section className="pt-24 md:pt-32 pb-12 md:pb-20 bg-primary relative overflow-hidden">
        <div className="section-container relative z-10">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="max-w-xl px-4 text-left">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/80 mb-4 mb-6">
                About Us
              </span>
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight">
                {hero.headline}
              </h1>
              <p className="text-base md:text-xl text-white/70 leading-relaxed mb-6">
                {hero.description}
              </p>
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 max-w-md">
                <Trophy className="w-8 h-8 text-primary-foreground flex-shrink-0" />
                <div>
                  <p className="font-display font-bold text-white text-sm md:text-base leading-snug">
                    London & South East England Prestige Awards 2025/26
                  </p>
                  <p className="text-white/70 text-xs md:text-sm">
                    Winner in the Leadership Development Category
                  </p>
                </div>
              </div>
            </div>
            <div className="px-4">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                <img
                  src={hero.hero_image ? assetUrl(hero.hero_image) : prestigeAward}
                  alt="Sara Foundation Africa — London & South East England Prestige Awards 2025/26 winner"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reach */}
      <section className="py-8 md:py-12 bg-background">
        <div className="section-container">
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
            <span className="flex items-center gap-2 text-muted-foreground font-medium">
               Present in 11 African countries:
            </span>
            {countries.map((country) => (
              <span key={country.name} className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                {country.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 md:py-24 bg-background">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
            <div>
              <span className="section-badge mb-6">Our Story</span>
              <h2 className="section-title text-foreground mb-6">
                Building Bridges to{" "}
                <span className="gradient-text">Tech Excellence</span>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>{story.paragraph1}</p>
                <p>{story.paragraph2}</p>
                <p>{story.paragraph3}</p>
                <p>{storyParagraph4}</p>
              </div>
              <div className="mt-6 rounded-2xl overflow-hidden shadow-lg">
                <img
                  src={assetUrl(story.story_image1 || communityWorkshop)}
                  alt="Participants at a Sara Foundation Africa community workshop"
                  className="w-full h-48 md:h-64 object-contain"
                  onError={(e) => {
                    e.currentTarget.src = communityWorkshop;
                  }}
                />
              </div>
            </div>
            <div className="grid gap-6">
              <div className="card-modern p-8">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center shadow-lg flex-shrink-0">
                    <Target className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-foreground mb-2">Our Mission</h3>
                    <p className="text-muted-foreground">
                      {story.mission_text}
                    </p>
                  </div>
                </div>
              </div>
              <div className="card-modern p-8">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center shadow-lg flex-shrink-0">
                    <Eye className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-foreground mb-2">Our Vision</h3>
                    <p className="text-muted-foreground">
                      {story.vision_text}
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img
                  src={assetUrl(story.story_image2 || techEntrepreneurs)}
                  alt="Tech entrepreneurs collaborating"
                  className="w-full h-40 object-contain"
                  onError={(e) => {
                    e.currentTarget.src = techEntrepreneurs;
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Support */}
      <section className="py-16 md:py-24 bg-secondary/50">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center px-4">
            <span className="section-badge mb-4 md:mb-6">Who We Support</span>
            <h2 className="section-title text-foreground mb-6">
              Learners facing barriers to participation
            </h2>
            <p className="section-subtitle">
              We support young people aged 18 and above, particularly people from socially or economically
              disadvantaged, underserved or underrepresented communities. This includes women and young people who
              face barriers to tech education, social inclusion and participation.
            </p>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-16 md:py-24 bg-background">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16 px-4">
            <span className="section-badge mb-4 md:mb-6">How We Work</span>
            <h2 className="section-title text-foreground mb-4 md:mb-6">Our delivery model</h2>
            <p className="section-subtitle mx-auto">
              Every activity is linked to an approved charitable purpose and an intended public benefit.
            </p>
          </div>
          <ol className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto">
            {howWeWork.map((item, index) => (
              <li key={item.title} className="card-modern p-6 h-full">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-primary text-white font-bold text-sm mb-4">
                  {index + 1}
                </span>
                <h3 className="font-display font-bold text-lg text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </li>
            ))}
          </ol>
          <div className="text-center mt-10">
            <Button variant="outline" size="lg" asChild>
              <Link to="/our-work">See how our pathways work</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Key Initiatives */}
      <section className="py-16 md:py-24 bg-secondary/50">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16 px-4">
            <span className="section-badge mb-4 md:mb-6">{initiativesContent.badge}</span>
            <h2 className="section-title text-foreground mb-4 md:mb-6">
              {initiativesContent.headline}
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {initiatives.map((initiative) => (
              <article key={initiative.title} className="card-modern overflow-hidden h-full flex flex-col">
                <img
                  src={initiative.image}
                  alt={initiative.imageAlt}
                  loading="lazy"
                  className="w-full h-40 md:h-48 object-contain"
                />
                <div className="p-6 md:p-8 flex flex-col flex-1">
                  <h3 className="font-display font-bold text-lg text-foreground mb-3">{initiative.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1">{initiative.description}</p>
                  <Link
                    to={initiative.href}
                    className="inline-flex items-center gap-2 py-1.5 mt-4 text-sm font-medium text-primary hover:underline"
                  >
                    Explore this pathway
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-background">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16 px-4">
            <span className="section-badge mb-4 md:mb-6">Our Values</span>
            <h2 className="section-title text-foreground mb-4 md:mb-6">
              What Drives Us
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {values.map((value) => (
              <div key={value.title} className="card-modern p-5 md:p-8 text-center group">
                <div className="w-12 h-12 md:w-16 md:h-16 mx-auto rounded-xl md:rounded-2xl bg-primary flex items-center justify-center mb-4 md:mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <value.icon className="w-6 h-6 md:w-8 md:h-8 text-white" />
                </div>
                <h3 className="font-display font-bold text-base md:text-lg mb-2 md:mb-3 text-foreground">{value.title}</h3>
                <p className="text-muted-foreground text-xs md:text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24 bg-secondary/50">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16 px-4">
            <span className="section-badge mb-4 md:mb-6">
              <Award className="w-4 h-4" />
              Our Journey
            </span>
            <h2 className="section-title text-foreground mb-4 md:mb-6">
              Milestones Along the Way
            </h2>
          </div>
          <div className="max-w-3xl mx-auto px-4">
            {milestones.map((milestone, index) => (
              <div key={`${milestone.year}-${milestone.title}`} className="flex gap-4 md:gap-6 mb-6 md:mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-primary flex items-center justify-center text-white font-bold text-xs md:text-sm">
                    {milestone.year}
                  </div>
                  {index < milestones.length - 1 && (
                    <div className="w-0.5 h-full bg-border mt-2" />
                  )}
                </div>
                <div className="card-modern p-4 md:p-6 flex-1">
                  <h3 className="font-display font-bold text-base md:text-lg text-foreground mb-1 md:mb-2">{milestone.title}</h3>
                  <p className="text-muted-foreground text-xs md:text-sm">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 md:py-24 bg-background">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16 px-4">
            <span className="section-badge mb-4 md:mb-6">
              <Users className="w-4 h-4" />
              {teamContent.badge}
            </span>
            <h2 className="section-title text-foreground mb-4 md:mb-6">
              {teamContent.headline}
            </h2>
            <p className="section-subtitle mx-auto">
              {teamContent.description}
            </p>
            <div className="mt-6">
              <Button variant="outline" asChild>
                <Link to="/transparency">Transparency &amp; Governance</Link>
              </Button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-10 md:mb-16 max-w-4xl mx-auto">
            {coreTeam.map((member) => (
              <div key={member.id} className="card-modern p-4 md:p-6 text-center group">
                <div className="w-20 h-20 md:w-28 md:h-28 mx-auto rounded-full overflow-hidden mb-3 md:mb-4 group-hover:scale-105 transition-transform ring-4 ring-primary/20">
                  {member.photo ? (
                    <img src={member.photo} alt={member.name} className="w-full h-full object-contain" />
                  ) : (
                    <div className="w-full h-full bg-primary/10 flex items-center justify-center">
                      <span className="text-xl md:text-2xl font-bold text-primary">
                        {member.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </span>
                    </div>
                  )}
                </div>
                <h3 className="font-display font-bold text-sm md:text-lg text-foreground mb-0.5 md:mb-1">{member.name}</h3>
                <p className="text-primary text-xs md:text-sm font-medium mb-1 md:mb-2">{member.role}</p>
                <p className="text-muted-foreground text-xs md:text-sm">{member.bio}</p>
              </div>
            ))}
          </div>

          {/* Board of Advisors */}
          <div className="text-center max-w-3xl mx-auto mb-8 md:mb-12 px-4">
            <h3 className="font-display font-bold text-xl md:text-2xl text-foreground mb-2 md:mb-4">
              Board of Advisors
            </h3>
            <p className="text-muted-foreground text-sm md:text-base">
              Industry leaders guiding our strategic direction.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
            {advisors.map((advisor) => (
              <div key={advisor.id} className="card-modern p-4 md:p-5 text-center">
                {advisor.photo ? (
                  <div className="w-12 h-12 md:w-16 md:h-16 mx-auto rounded-full overflow-hidden mb-2 md:mb-3 ring-2 ring-primary/20">
                    <img src={advisor.photo} alt={advisor.name} className="w-full h-full object-contain" />
                  </div>
                ) : (
                  <div className="w-12 h-12 md:w-16 md:h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-2 md:mb-3">
                    <span className="text-sm md:text-lg font-bold text-primary">
                      {advisor.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </span>
                  </div>
                )}
                <h4 className="font-semibold text-foreground text-xs md:text-sm mb-0.5">{advisor.name}</h4>
                <p className="text-muted-foreground text-xs mb-1">{advisor.affiliation}</p>
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  {advisor.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-16 md:py-24 bg-secondary/50">
        <div className="section-container">
          <div className="max-w-4xl mx-auto text-center px-4">
            <Quote className="w-12 h-12 md:w-16 md:h-16 mx-auto text-primary/20 mb-6 md:mb-8" />
            <blockquote className="text-xl md:text-2xl lg:text-3xl text-foreground font-display leading-relaxed mb-6 md:mb-8">
              "We believe that Africa's next generation of tech leaders are not just participants in the global tech economy – they are the ones who will shape its future."
            </blockquote>
            <p className="text-muted-foreground font-medium text-sm md:text-base">
              — Kalu Sarah, Founder
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-primary">
        <div className="section-container text-center px-4">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 md:mb-6">
            Join Our Mission
          </h2>
          <p className="text-white/70 text-base md:text-lg mb-6 md:mb-8 max-w-2xl mx-auto">
            Be part of the movement transforming Africa's tech ecosystem.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
            <Button variant="hero" size="lg" asChild>
              <Link to="/programs/cap">
                Explore Programs
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button variant="heroSecondary" size="lg" asChild>
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
}
