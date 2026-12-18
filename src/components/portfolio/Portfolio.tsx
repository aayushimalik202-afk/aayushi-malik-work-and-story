import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Download,
  Github,
  BriefcaseBusiness,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  MessageSquareText,
  Sparkles,
  X,
  Code2,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { buildContactMailto } from "@/lib/portfolio-contact";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import resumeAsset from "@/assets/Aayushi_Malik_Resume.pdf.asset.json";
import algorithmOdysseyPhoto from "@/assets/featured/algorithm-odyssey.jpeg.asset.json";
import binaryClubPhoto from "@/assets/featured/binary-club.jpeg.asset.json";
import englishDebatePhoto from "@/assets/featured/english-debate.webp.asset.json";
import nasscomVisitPhoto from "@/assets/featured/nasscom-visit.jpeg.asset.json";
import aiChatbotWorkshopAsset from "@/assets/certificates/ai-chatbot-workshop.jpeg.asset.json";
import aiDataEngineeringAnalystAsset from "@/assets/certificates/ai-data-engineering-analyst.jpeg.asset.json";
import aiDevopsAnalystAsset from "@/assets/certificates/ai-devops-analyst.jpeg.asset.json";
import algorithmOdysseyAsset from "@/assets/certificates/algorithm-odyssey.jpeg.asset.json";
import artificialIntelligenceAsset from "@/assets/certificates/artificial-intelligence.jpeg.asset.json";
import heroPortraitAsset from "@/assets/aayushi-portrait.jpeg.asset.json";
import binaryHacksAsset from "@/assets/certificates/binary-hacks-4.jpeg.asset.json";
import chatgptAiQuizAsset from "@/assets/certificates/chatgpt-ai-quiz.jpeg.asset.json";
import cybersecurityAsset from "@/assets/certificates/cybersecurity-101.jpeg.asset.json";
import englishDebateCompetitionAsset from "@/assets/certificates/english-debate-competition.jpeg.asset.json";
import fullStackDevelopmentAsset from "@/assets/certificates/full-stack-development-101.jpeg.asset.json";
import techHeistAsset from "@/assets/certificates/tech-heist.jpeg.asset.json";

import {
  certifications,
  educationHighlights,
  experienceEntries,
  featuredActivities,
  navigation,
  projectTopics,
  projects,
  services,
  skillGroups,
  socialProfiles,
  type FeaturedActivity,
} from "./data";

const certificateImages: Record<string, { src: string; width: number; height: number }> = {
  "Artificial Intelligence": { src: artificialIntelligenceAsset.url, width: 1600, height: 1131 },
  "AI – Data Engineering Analyst": { src: aiDataEngineeringAnalystAsset.url, width: 1600, height: 1130 },
  "AI DevOps Analyst": { src: aiDevopsAnalystAsset.url, width: 1600, height: 1130 },
  Cybersecurity: { src: cybersecurityAsset.url, width: 1600, height: 1131 },
  "Full Stack Development": { src: fullStackDevelopmentAsset.url, width: 1600, height: 1131 },
  "AI Chatbot Workshop": { src: aiChatbotWorkshopAsset.url, width: 1600, height: 1066 },
  "Tech Heist": { src: techHeistAsset.url, width: 1264, height: 843 },
  "Algorithm Odyssey": { src: algorithmOdysseyAsset.url, width: 1536, height: 1086 },
  "ChatGPT AI Quiz": { src: chatgptAiQuizAsset.url, width: 1600, height: 1093 },
  "English Debate Competition": { src: englishDebateCompetitionAsset.url, width: 1600, height: 1128 },
  "Binary Hacks 4.0 – Certificate of Appreciation": { src: binaryHacksAsset.url, width: 1600, height: 1165 },
};

const featuredImages = {
  binaryClub: { src: binaryClubPhoto.url, width: 1920, height: 1279, position: "50% 56%" },
  englishDebate: { src: englishDebatePhoto.url, width: 1920, height: 1080, position: "center" },
  nasscomVisit: { src: nasscomVisitPhoto.url, width: 1220, height: 686, position: "center" },
  algorithmOdyssey: { src: algorithmOdysseyPhoto.url, width: 1920, height: 1081, position: "center" },
};

function SectionHeading({
  eyebrow,
  title,
  description,
  id,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
}) {
  return (
    <div className="section-heading">
      <span className="section-eyebrow"><span />{eyebrow}</span>
      <h2 id={id}>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}

function ProfileLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "social-links social-links-compact" : "social-links"}>
      {socialProfiles.map((profile) => {
        const Icon = profile.icon;
        return (
          <a
            aria-label={`Open Aayushi's ${profile.label} profile`}
            className="social-link"
            href={profile.href}
            key={profile.label}
            rel="noreferrer"
            target="_blank"
          >
            <Icon aria-hidden="true" size={17} />
            {!compact ? <span>{profile.label}</span> : null}
            {compact ? <span className="sr-only">{profile.label}</span> : null}
          </a>
        );
      })}
    </div>
  );
}

function PortfolioNavigation() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = navigation
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section instanceof HTMLElement);
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio);
        const visibleSection = visibleEntries[0]?.target;
        if (visibleSection instanceof HTMLElement) setActiveSection(visibleSection.id);
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: [0.05, 0.2, 0.45] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner content-width">
        <a aria-label="Aayushi Malik, home" className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">AM</span>
          <span className="brand-name">aayushi<span>.</span></span>
        </a>

        <button
          aria-controls="portfolio-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <nav
          aria-label="Main navigation"
          className={menuOpen ? "navigation navigation-open" : "navigation"}
          id="portfolio-navigation"
        >
          {navigation.map((item) => (
            <a
              aria-current={activeSection === item.id ? "location" : undefined}
              className={activeSection === item.id ? "nav-link nav-link-active" : "nav-link"}
              href={`#${item.id}`}
              key={item.id}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a className="header-contact" href="#contact">
          Let&apos;s talk <ArrowUpRight aria-hidden="true" size={15} />
        </a>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="hero-section page-section" id="home">
      <div className="hero-grid content-width">
        <div className="hero-copy">
          <div className="availability-pill"><span className="availability-dot" /> Freelancer · AI &amp; ML student</div>
          <p className="hero-intro">Hello there, I&apos;m</p>
          <h1 id="hero-title">Aayushi <span>Malik.</span></h1>
          <p className="hero-role">AI &amp; ML Student <i /> Full Stack Developer <i /> AI Enthusiast <i /> Freelancer</p>
          <p className="hero-description">
            I&apos;m passionate about building modern web applications, exploring artificial intelligence,
            and developing thoughtful digital solutions that bring ideas to life.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              View My Projects <ArrowRight aria-hidden="true" size={17} />
            </a>
            <a className="button button-secondary" href="#contact">
              Hire Me <ArrowUpRight aria-hidden="true" size={17} />
            </a>
            <a className="button button-quiet" download="Aayushi_Malik_Resume.pdf" href={resumeAsset.url}>
              <Download aria-hidden="true" size={16} /> Download Resume
            </a>
          </div>

          <div className="hero-bottom-row">
            <ProfileLinks />
            <a className="scroll-cue" href="#about">
              <span>Scroll to explore</span><ArrowDown aria-hidden="true" size={15} />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-orbit visual-orbit-one" />
          <div className="visual-orbit visual-orbit-two" />
          <div className="visual-spark visual-spark-one">✦</div>
          <div className="visual-spark visual-spark-two">✧</div>
          <div className="profile-card-float">
            <div className="profile-photo-slot">
              <img
                alt="Aayushi Malik"
                className="profile-photo-image"
                fetchPriority="high"
                height={1600}
                loading="eager"
                src={heroPortraitAsset.url}
                width={900}
              />
            </div>
            <div className="profile-card-caption">
              <div><strong>Aayushi Malik</strong><span>AI &amp; ML · Developer</span></div>
              <span className="caption-sparkle"><Sparkles aria-hidden="true" size={18} /></span>
            </div>
          </div>
          <div aria-hidden="true" className="code-window">
            <div className="code-window-top"><span /><span /><span /><small>ideas.ts</small></div>
            <div className="code-lines">
              <span className="code-line"><b>01</b><i>const</i> interests = [</span>
              <span className="code-line"><b>02</b><em>&quot;web development&quot;</em>,</span>
              <span className="code-line"><b>03</b><em>&quot;artificial intelligence&quot;</em>,</span>
              <span className="code-line"><b>04</b><em>&quot;creative solutions&quot;</em></span>
              <span className="code-line"><b>05</b>];</span>
              <span className="code-line code-line-comment"><b>06</b>// always learning ✨</span>
            </div>
          </div>
          <div className="visual-chip visual-chip-top"><span className="chip-indicator" /> Curious by nature</div>
          <div className="visual-chip visual-chip-bottom"><Code2 aria-hidden="true" size={16} /> Build · learn · repeat</div>
        </div>
      </div>
      <a aria-label="Continue to about Aayushi" className="hero-down" href="#about"><ArrowDown aria-hidden="true" /></a>
    </section>
  );
}

function AboutSection() {
  return (
    <section aria-labelledby="about-title" className="page-section section-block" id="about">
      <div className="content-width">
        <SectionHeading
          eyebrow="A little about me"
          title="Curious mind. Creative builder."
          description="Aayushi Malik is a B.Tech student specializing in Artificial Intelligence and Machine Learning at Raj Kumar Goel Institute (2025–2029)."
        />
        <div className="about-grid">
          <article className="about-story surface-card">
            <span className="card-overline"><Sparkles aria-hidden="true" size={16} /> My perspective</span>
            <h3 id="about-title">Technology is a canvas for ideas.</h3>
            <p>
              She is interested in web development, app development, AI/ML and full-stack technologies.
              Her experience includes an AI internship at InAmigos Foundation and a current No-Code
              Development internship at Pledge India Foundation.
            </p>
            <p>
              Beyond building, she has participated in hackathons, coding competitions, technical
              workshops and community activities—always finding new ways to learn and contribute.
            </p>
            <div className="about-signoff"><span className="signoff-line" /> Building with curiosity, always.</div>
          </article>
          <div className="about-topics">
            {projectTopics.map((topic) => {
              const Icon = topic.icon;
              return (
                <div className="topic-card" key={topic.label}>
                  <span className="topic-icon"><Icon aria-hidden="true" size={19} /></span>
                  <span>{topic.label}</span>
                  <Check aria-hidden="true" className="topic-check" size={15} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function EducationSection() {
  return (
    <section aria-labelledby="education-title" className="page-section section-block section-tinted" id="education">
      <div className="content-width">
        <SectionHeading
          eyebrow="The learning journey"
          title="Education"
          description="A foundation in technology, with a focus on intelligent systems and what comes next."
        />
        <div className="education-layout">
          <article className="education-card surface-card">
            <div className="timeline-marker"><GraduationCap aria-hidden="true" size={22} /></div>
            <div className="education-copy">
              <span className="education-date">2025 — 2029 <span>·</span> Expected graduation 2029</span>
              <h3 id="education-title">B.Tech — Artificial Intelligence &amp; Machine Learning</h3>
              <p>Raj Kumar Goel Institute</p>
              <div className="education-badge">Undergraduate degree</div>
            </div>
            <div className="education-decoration"><span>AI</span><i>×</i><span>ML</span></div>
          </article>
          <div className="education-stats">
            {educationHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <article className="education-stat surface-card" key={item.label}>
                  <span className="stat-icon"><Icon aria-hidden="true" size={18} /></span>
                  <div><strong>{item.value}</strong><span>{item.label}</span></div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section aria-labelledby="experience-title" className="page-section section-block" id="experience">
      <div className="content-width">
        <SectionHeading
          eyebrow="Where I’ve been"
          title="Experience"
          description="Early-career opportunities to learn, contribute and grow alongside mission-driven teams."
        />
        <div className="experience-grid">
          {experienceEntries.map((entry, index) => (
            <article className="experience-card surface-card" key={entry.organization}>
              <div className="experience-topline">
                <span className="experience-icon"><BriefcaseBusiness aria-hidden="true" size={20} /></span>
                <span className={index === 0 ? "status-pill status-complete" : "status-pill status-current"}>
                  <span />{entry.status}
                </span>
              </div>
              <p className="experience-index">0{index + 1} / EXPERIENCE</p>
              <h3>{entry.role}</h3>
              <p className="experience-org">{entry.organization}</p>
              <div className="experience-date">{entry.duration}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section aria-labelledby="skills-title" className="page-section section-block section-tinted" id="skills">
      <div className="content-width">
        <SectionHeading
          eyebrow="Tools of the trade"
          title="Skills & technologies"
          description="A growing toolkit across software, interfaces, data and intelligent applications."
        />
        <div className="skills-grid">
          {skillGroups.map((group) => {
            const Icon = group.icon;
            return (
              <article className="skill-card surface-card" key={group.title}>
                <div className="skill-card-heading"><span className="skill-icon"><Icon aria-hidden="true" size={19} /></span><h3>{group.title}</h3></div>
                <div className="skill-tags">
                  {group.skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section aria-labelledby="services-title" className="page-section section-block" id="services">
      <div className="content-width">
        <SectionHeading
          eyebrow="How I can help"
          title="Services"
          description="Practical, thoughtful digital work—from the first idea through a polished experience."
        />
        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <article className="service-card surface-card" key={service.title}>
                <div className="service-card-top"><span className="service-icon"><Icon aria-hidden="true" size={23} /></span><span className="service-index">0{index + 1}</span></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a className="text-link" href="#contact">Contact Me <ArrowUpRight aria-hidden="true" size={15} /></a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section aria-labelledby="projects-title" className="page-section section-block section-tinted" id="projects">
      <div className="content-width">
        <SectionHeading
          eyebrow="A few things I’m building"
          title="Featured projects"
          description="An evolving collection of ideas across voice, e-commerce and safer browsing."
        />
        <div className="projects-grid">
          {projects.map((project, index) => {
            return (
              <a
                className="project-card surface-card"
                href={project.href}
                key={project.title}
                rel="noopener noreferrer"
                target="_blank"
              >
                <div className={`project-art project-art-${index + 1}`}>
                  <img
                    alt={project.imageAlt}
                    className="relative z-1 h-full w-full rounded-lg object-cover"
                    height={800}
                    loading="lazy"
                    src={project.image}
                    width={1200}
                  />
                  <span className="project-art-index">PROJECT / 0{index + 1}</span>
                </div>
                <div className="project-card-body">
                  <div className="project-label">{project.label}</div>
                  <h3 id={index === 0 ? "projects-title" : undefined}>{project.title}</h3>
                  <p>{project.description}</p>
                  <span className="button button-secondary project-live-button">
                    View Live Project <ArrowUpRight aria-hidden="true" size={15} />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FeaturedSection() {
  const [selectedActivity, setSelectedActivity] = useState<FeaturedActivity | null>(null);

  return (
    <section aria-labelledby="featured-title" className="page-section section-block section-tinted" id="featured">
      <div className="content-width">
        <SectionHeading
          eyebrow="Beyond the classroom"
          id="featured-title"
          title="Featured"
          description="Leadership, public speaking, industry exposure, and technical challenges—moments that shaped how I learn and collaborate."
        />
        <div className="featured-grid">
          {featuredActivities.map((activity) => {
            const image = featuredImages[activity.image];

            return (
              <button
                aria-label={`View photo and details: ${activity.title}`}
                className="featured-card surface-card"
                key={activity.title}
                onClick={() => setSelectedActivity(activity)}
                type="button"
              >
                <span className="featured-photo-frame">
                  <img
                    alt={activity.title}
                    className="featured-photo"
                    decoding="async"
                    height={image.height}
                    loading="lazy"
                    src={image.src}
                    style={{ objectPosition: image.position }}
                    width={image.width}
                  />
                </span>
                <span className="featured-card-body">
                  <span className="featured-tag">{activity.tag}</span>
                  <span className="featured-card-title">{activity.title}</span>
                  <span className="featured-card-description">{activity.description}</span>
                  <span className="featured-action">View full photo <ArrowUpRight aria-hidden="true" size={15} /></span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <Dialog
        onOpenChange={(open) => {
          if (!open) setSelectedActivity(null);
        }}
        open={selectedActivity !== null}
      >
        <DialogContent className="featured-dialog">
          {selectedActivity ? (
            <>
              <img
                alt={selectedActivity.title}
                className="featured-lightbox-image"
                decoding="async"
                height={featuredImages[selectedActivity.image].height}
                src={featuredImages[selectedActivity.image].src}
                width={featuredImages[selectedActivity.image].width}
              />
              <div className="featured-lightbox-copy">
                <span className="featured-tag">{selectedActivity.tag}</span>
                <DialogHeader className="featured-lightbox-heading">
                  <DialogTitle>{selectedActivity.title}</DialogTitle>
                  <DialogDescription>{selectedActivity.description}</DialogDescription>
                </DialogHeader>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function CertificationsSection() {
  return (
    <section aria-labelledby="certifications-title" className="page-section section-block section-tinted" id="certifications">
      <div className="content-width">
        <SectionHeading
          eyebrow="Learning in action"
          title="Certifications & participation"
          description="Certificates and participation records can be added here as they become available."
        />
        <div className="certifications-grid">
          {certifications.map((certification, index) => {
            const image = certificateImages[certification];
            if (!image) return null;

            return (
              <article className="certification-card surface-card" key={certification}>
                <div className={`certificate-art certificate-art-${index % 4}${certification === "English Debate Competition" ? " certificate-art-light" : ""}`}>
                  <a
                    aria-label={`View ${certification} certificate full size`}
                    className="certificate-image-link"
                    href={image.src}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <img
                      alt={`${certification} certificate`}
                      className="certificate-image"
                      decoding="async"
                      height={image.height}
                      loading="lazy"
                      src={image.src}
                      width={image.width}
                    />
                  </a>
                </div>
                <div className="certificate-caption">
                  <span className="certificate-index">CERTIFICATE / {String(index + 1).padStart(2, "0")}</span>
                  <h3 id={index === 0 ? "certifications-title" : undefined}>{certification}</h3>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [preparedHref, setPreparedHref] = useState("");
  const [formMessage, setFormMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const href = buildContactMailto({
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      subject: String(formData.get("subject") ?? ""),
      message: String(formData.get("message") ?? ""),
    });
    setPreparedHref(href);
    setFormMessage("Your email is ready. Nothing is sent or stored by this site.");
  };

  return (
    <section aria-labelledby="contact-title" className="page-section section-block contact-section" id="contact">
      <div className="content-width">
        <SectionHeading
          eyebrow="Have a project in mind?"
          title="Let’s make something meaningful."
          description="For freelance work, collaboration or a friendly hello—reach out through any of these channels."
        />
        <div className="contact-grid">
          <div className="contact-details">
            <article className="contact-email-card surface-card">
              <span className="contact-icon"><Mail aria-hidden="true" size={21} /></span>
              <div><span className="contact-label">Write me an email</span><a href="mailto:aayushimalik202@gmail.com">aayushimalik202@gmail.com</a></div>
              <ArrowUpRight aria-hidden="true" className="contact-arrow" size={19} />
            </article>
            <div className="contact-social-card surface-card">
              <div className="contact-card-heading"><h3>Find me online</h3><span>Let&apos;s connect</span></div>
              {socialProfiles.map((profile) => {
                const Icon = profile.icon;
                return (
                  <a className="contact-social-row" href={profile.href} key={profile.label} rel="noreferrer" target="_blank">
                    <span className="contact-social-icon"><Icon aria-hidden="true" size={17} /></span>
                    <span>{profile.label}</span>
                    <ArrowUpRight aria-hidden="true" className="contact-social-arrow" size={15} />
                  </a>
                );
              })}
            </div>
            <p className="contact-response-note"><Sparkles aria-hidden="true" size={15} /> A good conversation can start anywhere.</p>
          </div>

          <form className="contact-form surface-card" onSubmit={handleSubmit}>
            <div className="form-heading"><MessageSquareText aria-hidden="true" size={20} /><div><h3 id="contact-title">Send a message</h3><p>Share a little about what you have in mind.</p></div></div>
            <div className="form-row">
              <label className="form-field">Name<input autoComplete="name" name="name" placeholder="Your name" required /></label>
              <label className="form-field">Email<input autoComplete="email" name="email" placeholder="you@example.com" required type="email" /></label>
            </div>
            <label className="form-field">Subject<input name="subject" placeholder="What would you like to discuss?" required /></label>
            <label className="form-field">Message<textarea name="message" placeholder="A few details about your idea..." required rows={5} /></label>
            <button className="button button-primary form-submit" type="submit">Prepare email <ArrowRight aria-hidden="true" size={16} /></button>
            {formMessage ? (
              <div className="form-feedback" role="status">
                <span className="feedback-icon"><Check aria-hidden="true" size={15} /></span>
                <div><p>{formMessage}</p><a href={preparedHref}>Open your email app <ArrowUpRight aria-hidden="true" size={14} /></a></div>
              </div>
            ) : (
              <p className="form-fine-print">This form prepares an email on your device; it does not send anything by itself.</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function PortfolioFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main content-width">
        <div className="footer-brand-block">
          <a aria-label="Aayushi Malik, back to top" className="brand" href="#home">
            <span className="brand-mark">AM</span><span className="brand-name">aayushi<span>.</span></span>
          </a>
          <p>AI &amp; ML student building thoughtful web, app and AI experiences.</p>
          <ProfileLinks compact />
        </div>
        <div className="footer-nav-block">
          <h2>Explore</h2>
          <nav aria-label="Footer navigation" className="footer-navigation">
            {navigation.slice(1).map((item) => <a href={`#${item.id}`} key={item.id}>{item.label}</a>)}
          </nav>
        </div>
        <div className="footer-contact-block">
          <h2>Get in touch</h2>
          <a href="mailto:aayushimalik202@gmail.com"><Mail aria-hidden="true" size={16} />aayushimalik202@gmail.com</a>
          <a className="footer-cta" href="#contact">Start a conversation <ArrowUpRight aria-hidden="true" size={15} /></a>
        </div>
      </div>
      <div className="footer-bottom content-width"><span>© {new Date().getFullYear()} Aayushi Malik. All rights reserved.</span><span>Designed with intention <span className="footer-heart">✦</span></span></div>
    </footer>
  );
}

export default function Portfolio() {
  return (
    <div className="portfolio-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <PortfolioNavigation />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <ExperienceSection />
        <SkillsSection />
        <ServicesSection />
        <ProjectsSection />
        <FeaturedSection />
        <CertificationsSection />
        <ContactSection />
      </main>
      <PortfolioFooter />
    </div>
  );
}