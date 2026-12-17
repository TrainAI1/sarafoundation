import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Loader2, Mail, MapPin, Phone, Send, MessageSquare, Clock, CheckCircle2, Linkedin, Twitter, Instagram, HelpCircle, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import communityWorkshop from "@/assets/community-workshop.jpg";
import contactTeam from "@/assets/contact-team.jpg";
import { supabase } from "@/integrations/supabase/client";
import { usePageContent } from "@/hooks/usePageContent";
import { assetUrl } from "@/lib/assetUrl";
import { useFAQItems } from "@/hooks/useFAQItems";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const socialLinks = [
  { icon: Linkedin, name: "LinkedIn", href: "https://www.linkedin.com/company/sara-foundation/" },
  { icon: Twitter, name: "Twitter/X", href: "https://x.com/Sarafoundations" },
  { icon: Instagram, name: "Instagram", href: "https://www.instagram.com/sarafoundation.africa" },
];

const topics = [
  "General Inquiry",
  "Program Application",
  "Partnership Opportunity",
  "Donation/Sponsorship",
  "Media/Press",
  "Other",
];

const contactFaqDefaults = [
  { question: "How quickly will I get a response?", answer: "We aim to respond to all inquiries within 24–48 business hours. Urgent matters are prioritized." },
  { question: "Which office should I contact?", answer: "You can reach either our London (UK) or Lagos (Nigeria) office. Both teams coordinate closely, so either office can assist you." },
  { question: "Can I schedule a meeting?", answer: "Yes! Use the contact form and select your topic. Our team will reach out to schedule a meeting at a convenient time." },
  { question: "I'm interested in volunteering. How do I apply?", answer: "Select 'General Inquiry' in the form and mention your interest in volunteering. We'll connect you with our volunteer coordination team." },
];

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ firstName: "", lastName: "", email: "", topic: "General Inquiry", message: "" });
  const { toast } = useToast();
  const { data: dbFaqs } = useFAQItems();
  const faqs = dbFaqs && dbFaqs.length > 0
    ? dbFaqs.map(f => ({ question: f.question, answer: f.answer }))
    : contactFaqDefaults;

  const { data: contactContent } = usePageContent("contact-info", {
    headline: "Let's Start a Conversation",
    description: "Have questions about our programs or want to partner with us? We'd love to hear from you.",
    email: "info@sarafoundationafrica.com",
    phone: "+44 7435 126104",
    phone_ng: "+234 9076 664049",
    office_hours: "Mon - Fri, 9am - 5pm",
    address: "E14 8AT, London, UK",
    offices: [
      { city: "London", country: "United Kingdom", address: "E14 8AT, London" },
      { city: "Lagos", country: "Nigeria", address: "Bafaj Crescent, Awoyaya-Eputu, Ibeju Lekki" },
    ],
  });

  const contactInfo = [
    { icon: Mail, title: "Email Us", value: contactContent.email, href: `mailto:${contactContent.email}` },
    { icon: Phone, title: "Call Us (UK)", value: contactContent.phone, href: `tel:${contactContent.phone.replace(/\s+/g, "")}` },
    { icon: Phone, title: "Call Us (NG)", value: contactContent.phone_ng, href: `tel:${contactContent.phone_ng.replace(/\s+/g, "")}` },
    { icon: Clock, title: "Office Hours", value: contactContent.office_hours, href: null },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const { error } = await supabase.from("contact_submissions").insert({
      first_name: formData.firstName,
      last_name: formData.lastName,
      email: formData.email,
      topic: formData.topic,
      message: formData.message,
    });
    
    setIsSubmitting(false);
    if (error) {
      toast({ title: "Error", description: "Could not send message. Please try again.", variant: "destructive" });
      return;
    }

    // Send notification (fire and forget)
    supabase.functions.invoke("notify", {
      body: { type: "contact", data: { first_name: formData.firstName, last_name: formData.lastName, email: formData.email, topic: formData.topic, message: formData.message } },
    }).catch(() => {});

    setIsSubmitted(true);
    toast({ title: "Message sent successfully!", description: "We'll get back to you within 24 hours." });
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Contact Us – Sara Foundation Africa</title>
        <meta name="description" content="Get in touch with Sara Foundation Africa. Reach out for program inquiries, partnership opportunities, or general questions." />
        <link rel="canonical" href="https://sarafoundationafrica.com/contact" />
        <meta property="og:title" content="Contact Us – Sara Foundation Africa" />
        <meta property="og:description" content="Get in touch with Sara Foundation Africa for program inquiries, partnership opportunities, or general questions." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://sarafoundationafrica.com/contact" />
        <meta property="og:image" content="https://sarafoundationafrica.com/hero-students.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact Us – Sara Foundation Africa" />
        <meta name="twitter:description" content="Get in touch with Sara Foundation Africa for program inquiries, partnership opportunities, or general questions." />
        <meta name="twitter:image" content="https://sarafoundationafrica.com/hero-students.jpg" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": (faqs ?? []).map((f) => ({
            "@type": "Question",
            "name": f.question,
            "acceptedAnswer": { "@type": "Answer", "text": f.answer },
          })),
        })}</script>
        <script type="application/ld+json">{JSON.stringify([
          {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Sara Foundation Africa – London Office",
            "image": "https://sarafoundationafrica.com/favicon.png",
            "url": "https://sarafoundationafrica.com/contact",
            "telephone": "+44 7435 126104",
            "email": "info@sarafoundationafrica.com",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "E14 8AT",
              "addressLocality": "London",
              "addressCountry": "GB",
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Sara Foundation Africa – Lagos Office",
            "image": "https://sarafoundationafrica.com/favicon.png",
            "url": "https://sarafoundationafrica.com/contact",
            "email": "info@sarafoundationafrica.com",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Bafaj Crescent, Awoyaya-Eputu, Ibeju Lekki",
              "addressLocality": "Lagos",
              "addressCountry": "NG",
            },
          },
        ])}</script>
      </Helmet>
      <Navbar />
      <main>
      {/* Hero with Image */}
      <section className="pt-24 md:pt-32 pb-12 md:pb-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={contactContent.hero_image ? assetUrl(contactContent.hero_image) : communityWorkshop} 
            alt="Sara Foundation community"
            className="w-full h-full object-contain"
            onError={(e) => { e.currentTarget.src = communityWorkshop; }}
          />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <div className="section-container relative z-10">
          <div className="max-w-3xl px-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/80 mb-4 mb-6">
              <MessageSquare className="w-3 h-3 md:w-4 md:h-4 text-primary-foreground" />
              Get in Touch
            </span>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight">
              {contactContent.headline}
            </h1>
            <p className="text-base md:text-xl text-white/70 leading-relaxed">
              {contactContent.description}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-10 md:gap-16">
            {/* Contact Form */}
            <div>
              <div className="card-modern p-6 md:p-8 lg:p-10">
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 mx-auto rounded-full bg-primary flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="font-display font-bold text-2xl text-foreground mb-3">
                      Thank You!
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Your message has been sent successfully. We'll get back to you within 24 hours.
                    </p>
                    <Button onClick={() => setIsSubmitted(false)}>
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <>
                    <h2 className="font-display font-bold text-xl md:text-2xl text-foreground mb-2">
                      Send us a Message
                    </h2>
                    <p className="text-muted-foreground text-sm md:text-base mb-6 md:mb-8">
                      Fill out the form below and we'll get back to you within 24 hours.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="contact-first-name" className="block text-sm font-medium text-foreground mb-2">
                            First Name *
                          </label>
                          <Input id="contact-first-name" name="firstName" autoComplete="given-name" placeholder="John" className="rounded-xl" required value={formData.firstName} onChange={(e) => setFormData(p => ({...p, firstName: e.target.value}))} />
                        </div>
                        <div>
                          <label htmlFor="contact-last-name" className="block text-sm font-medium text-foreground mb-2">
                            Last Name *
                          </label>
                          <Input id="contact-last-name" name="lastName" autoComplete="family-name" placeholder="Doe" className="rounded-xl" required value={formData.lastName} onChange={(e) => setFormData(p => ({...p, lastName: e.target.value}))} />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="contact-email" className="block text-sm font-medium text-foreground mb-2">
                          Email Address *
                        </label>
                        <Input id="contact-email" name="email" autoComplete="email" type="email" placeholder="john@example.com" className="rounded-xl" required value={formData.email} onChange={(e) => setFormData(p => ({...p, email: e.target.value}))} />
                      </div>

                      <div>
                        <label htmlFor="contact-topic" className="block text-sm font-medium text-foreground mb-2">
                          Topic
                        </label>
                        <select id="contact-topic" name="topic" className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm" value={formData.topic} onChange={(e) => setFormData(p => ({...p, topic: e.target.value}))}>
                          {topics.map((topic) => (
                            <option key={topic} value={topic}>{topic}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="contact-message" className="block text-sm font-medium text-foreground mb-2">
                          Message *
                        </label>
                        <Textarea 
                          id="contact-message"
                          name="message"
                          placeholder="Tell us more about your inquiry..." 
                          className="rounded-xl min-h-[120px] md:min-h-[150px]" 
                          required
                          value={formData.message}
                          onChange={(e) => setFormData(p => ({...p, message: e.target.value}))}
                        />
                      </div>

                      <Button 
                        type="submit" 
                        size="lg" 
                        className="w-full glow-effect"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                          <Send className="w-5 h-5" />
                        )}
                        {isSubmitting ? "Sending..." : "Send Message"}
                      </Button>
                    </form>
                  </>
                )}
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-4 md:space-y-6">
              <div>
                <h2 className="font-display font-bold text-xl md:text-2xl text-foreground mb-2">
                  Contact Information
                </h2>
                <p className="text-muted-foreground text-sm md:text-base">
                  Reach out through any of these channels.
                </p>
              </div>

              <div className="grid gap-3 md:gap-4">
                {contactInfo.map((item) => (
                  <div key={item.title} className="card-modern p-4 md:p-6 flex items-center gap-4 md:gap-5">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-primary flex items-center justify-center shadow-lg flex-shrink-0">
                      <item.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs md:text-sm text-muted-foreground">{item.title}</p>
                      {item.href ? (
                        <a href={item.href} className="font-semibold text-foreground hover:text-primary transition-colors text-sm md:text-base break-all">
                          {item.value}
                        </a>
                      ) : (
                        <p className="font-semibold text-foreground text-sm md:text-base">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="card-modern p-4 md:p-6">
                <h3 className="font-semibold text-foreground mb-3 md:mb-4 text-sm md:text-base">Follow Us</h3>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-secondary flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                      aria-label={social.name}
                    >
                      <social.icon className="w-4 h-4 md:w-5 md:h-5" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Image instead of map */}
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img
                   src={contactContent.team_image ? assetUrl(contactContent.team_image) : contactTeam}
                   alt="Sara Foundation Africa team members collaborating around a laptop"
                   loading="lazy"
                   className="w-full h-40 md:h-56 object-contain"
                   onError={(e) => { e.currentTarget.src = contactTeam; }}
                 />
                <div className="p-4 bg-card">
                  <p className="font-semibold text-foreground text-sm">Join Our Community</p>
                  <p className="text-xs text-muted-foreground mb-3">Connecting young people and women across Africa</p>
                  <div className="flex flex-col gap-2">
                    <Link to="/programs/cap/apply">
                      <Button size="sm" className="w-full text-xs">
                        Join CAP Tech Hub
                        <ArrowRight className="w-3 h-3 ml-1" />
                      </Button>
                    </Link>
                    <Link to="/programs/flip/apply">
                      <Button size="sm" variant="outline" className="w-full text-xs">
                        Join FLIP Fellowship
                        <ArrowRight className="w-3 h-3 ml-1" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-secondary/50">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16 px-4">
            <span className="section-badge mb-4 md:mb-6">
              <HelpCircle className="w-4 h-4" />
              FAQ
            </span>
            <h2 className="section-title text-foreground mb-4 md:mb-6">
              Common <span className="gradient-text">Questions</span>
            </h2>
          </div>

          <div className="max-w-3xl mx-auto px-4">
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, idx) => (
                <AccordionItem key={idx} value={`faq-${idx}`} className="card-modern border-none px-5 md:px-6">
                  <AccordionTrigger className="text-left text-sm md:text-base font-semibold text-foreground hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm md:text-base leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="py-16 md:py-24 bg-background">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
            <span className="section-badge mb-4 md:mb-6">
              <MapPin className="w-4 h-4" />
              Our Offices
            </span>
            <h2 className="section-title text-foreground mb-4 md:mb-6">
              Find Us Across Africa
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 md:gap-6 max-w-2xl mx-auto">
            {(contactContent.offices as { city: string; country: string; address: string }[]).map((office) => (
              <div key={office.city} className="card-modern p-5 md:p-6 text-center">
                <div className="w-10 h-10 md:w-12 md:h-12 mx-auto rounded-lg md:rounded-xl bg-primary flex items-center justify-center mb-3 md:mb-4">
                  <MapPin className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
                <h3 className="font-display font-bold text-base md:text-lg text-foreground mb-1">{office.city}</h3>
                <p className="text-primary text-xs md:text-sm font-medium mb-1 md:mb-2">{office.country}</p>
                <p className="text-muted-foreground text-xs md:text-sm">{office.address}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
}
