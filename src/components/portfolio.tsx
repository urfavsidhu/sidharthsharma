import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  LazyMotion,
  domAnimation,
  m,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Code2,
  Cloud,
  Database,
  FileCheck2,
  GitBranch,
  Github,
  Hand,
  GraduationCap,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Network,
  Palette,
  PanelsTopLeft,
  Phone,
  Server,
  Sun,
  Terminal,
  Twitter,
  Youtube,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

const profileName = "Sidharth Sharma";
const location = "Uttar Pradesh, India";
const roles = ["Full Stack Developer", "MERN Stack Learner", "Content Creator"];

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const socialLinks: { label: string; href: string; Icon: LucideIcon }[] = [
  { label: "GitHub", href: "https://github.com/urfavsidhu", Icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sidharth-sharma-043257433", Icon: Linkedin },
  { label: "YouTube", href: "https://www.youtube.com/@ExploitMetrix", Icon: Youtube },
  { label: "X (Twitter)", href: "https://x.com/Sidhart46362858", Icon: Twitter },
  { label: "Instagram", href: "https://instagram.com/urfav_sidhuu", Icon: Instagram },
  { label: "Email", href: "mailto:bcasidharth@gmail.com", Icon: Mail },
];

const skillGroups: { title: string; skills: { name: string; Icon: LucideIcon }[] }[] = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", Icon: Code2 },
      { name: "CSS", Icon: Palette },
      { name: "JavaScript", Icon: Code2 },
      { name: "React", Icon: PanelsTopLeft },
      { name: "Tailwind CSS", Icon: Palette },
    ],
  },
  {
    title: "Backend & Database",
    skills: [
      { name: "Node.js", Icon: Server },
      { name: "Express", Icon: Network },
      { name: "MongoDB", Icon: Database },
      { name: "Firebase", Icon: Database },
      { name: "Supabase", Icon: Database },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", Icon: GitBranch },
      { name: "GitHub", Icon: Github },
      { name: "VS Code", Icon: Terminal },
      { name: "Vercel", Icon: Cloud },
      { name: "Cloudflare", Icon: Cloud },
      { name: "Figma", Icon: Palette },
    ],
  },
];

type ProjectVisual = "habits" | "zoo" | "services" | "certificate" | "workdone" | "gesture";

type Project = {
  name: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl: string;
  image?: string;
  visual: ProjectVisual;
  Icon: LucideIcon;
};

const projects: Project[] = [
  {
    name: "OCWorkDone",
    description: "OCWorkDone is a web-based productivity toolbox designed to automate repetitive tasks. It simplifies passport photo creation by combining automatic cropping, background removal, and print-ready A4 sheet generation into a seamless, one-click workflow.",
    technologies: ["React", "Automation", "Vercel"],
    liveUrl: "https://ocworkdone.vercel.app",
    githubUrl: "https://github.com/urfavsidhu",
    image: "/ocworkdone-project.png",
    visual: "workdone",
    Icon: Zap,
  },
  {
    name: "GestureFlow",
    description: "GestureFlow is a computer vision-based application that enables users to control their computers using hand gestures. It leverages real-time hand tracking and gesture recognition to deliver an intuitive, touchless, and interactive computing experience.",
    technologies: ["Gesture Recognition", "Hand Tracking", "Computer Vision"],
    githubUrl: "https://github.com/urfavsidhu/GestureFlow",
    image: "/gestureflow-project.png",
    visual: "gesture",
    Icon: Hand,
  },
  {
    name: "DailyHabits",
    description: "DailyHabits is a modern habit-tracking web application designed to help users build consistent routines, maintain daily streaks, and visualize their progress. Its intuitive interface makes tracking habits and staying organized simple and engaging.",
    technologies: ["React", "TanStack Start", "Supabase"],
    liveUrl: "https://example.com/dailyhabits",
    githubUrl: "https://github.com/urfavsidhu",
    image: "/dailyhabits-project.png",
    visual: "habits",
    Icon: Check,
  },
  {
    name: "Smart Zoo Navigator",
    description: "Smart Zoo Navigator is a web-based visitor guide designed for Kanpur Zoological Park. It combines an interactive park map, animal information, and habitat details to help visitors explore the zoo, discover wildlife, and navigate the park more efficiently.",
    technologies: ["React", "Supabase", "Interactive Maps", "Digital Navigation", "Web Application"],
    liveUrl: "https://example.com/smart-zoo-navigator",
    githubUrl: "https://github.com/urfavsidhu",
    image: "/smart-zoo-navigator-project.png",
    visual: "zoo",
    Icon: MapPin,
  },
];

// One single glowing wave, drawn in real pixels for the full page height (no stretching).
function buildWavePath(width: number, height: number) {
  const segments = Math.max(4, Math.round(height / 650));
  const left = Math.max(width * 0.05, 24);
  const right = width - left;
  const step = height / segments;
  let d = `M ${right} 0`;
  for (let i = 0; i < segments; i += 1) {
    const fromX = i % 2 === 0 ? right : left;
    const toX = i % 2 === 0 ? left : right;
    const y = i * step;
    d += ` C ${fromX} ${y + step / 2}, ${toX} ${y + step / 2}, ${toX} ${y + step}`;
  }
  return d;
}

function ScrollWave() {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const pageHeightRef = useRef(0);
  const samplesRef = useRef<{ xs: number[]; ys: number[] }>({ xs: [], ys: [] });
  const [size, setSize] = useState({ width: 0, height: 0 });

  // How much of the page has been explored: 0 at the very top (no line yet), 1 at the very bottom.
  // The tip then sweeps down through the viewport as you scroll. The page height is cached (no layout reads while scrolling).
  const explored = useTransform(scrollY, (y) => {
    const pageHeight = pageHeightRef.current;
    if (typeof window === "undefined" || pageHeight <= 0) return 0;
    const maxScroll = Math.max(pageHeight - window.innerHeight, 1);
    return Math.min(Math.max(y / maxScroll, 0), 1);
  });
  const progress = useSpring(explored, { stiffness: 90, damping: 26, mass: 0.5 });

  // The glowing line is drawn once. Scrolling only reveals more of it with a cheap clip (no re-painting of the glow).
  const clip = useTransform(progress, (p) => `inset(0px 0px ${((1 - p) * 100).toFixed(3)}% 0px)`);
  const headY = useTransform(progress, (p) => p * pageHeightRef.current);
  const headOpacity = useTransform(progress, (p) => (p < 0.004 ? 0 : 1));
  const headX = useTransform(headY, (y) => {
    const { xs, ys } = samplesRef.current;
    if (ys.length === 0) return 0;
    let low = 0;
    let high = ys.length - 1;
    while (low < high) {
      const mid = (low + high) >> 1;
      if ((ys[mid] ?? 0) < y) low = mid + 1;
      else high = mid;
    }
    const upperY = ys[low] ?? y;
    const lowerY = ys[Math.max(low - 1, 0)] ?? upperY;
    const upperX = xs[low] ?? 0;
    const lowerX = xs[Math.max(low - 1, 0)] ?? upperX;
    const span = upperY - lowerY;
    const t = span > 0 ? Math.min(Math.max((y - lowerY) / span, 0), 1) : 1;
    return lowerX + (upperX - lowerX) * t;
  });

  useEffect(() => {
    const element = wrapRef.current;
    if (!element) return;
    const update = () => {
      pageHeightRef.current = element.offsetHeight;
      setSize({ width: element.offsetWidth, height: element.offsetHeight });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const d = size.width > 0 && size.height > 0 ? buildWavePath(size.width, size.height) : "";

  // Sample the path once so the glowing head can sit exactly on the line at the revealed height.
  useEffect(() => {
    const path = pathRef.current;
    if (!path || !d) return;
    const total = path.getTotalLength();
    const count = 300;
    const xs: number[] = [];
    const ys: number[] = [];
    for (let i = 0; i <= count; i += 1) {
      const point = path.getPointAtLength((total * i) / count);
      xs.push(point.x);
      ys.push(point.y);
    }
    samplesRef.current = { xs, ys };
    headY.set(progress.get() * size.height);
  }, [d, headY, progress, size.height]);

  return (
    <div className="scroll-wave" ref={wrapRef} aria-hidden="true">
      {d && (
        <>
          <m.svg
            className="scroll-wave-svg"
            width={size.width}
            height={size.height}
            viewBox={`0 0 ${size.width} ${size.height}`}
            focusable="false"
            style={reduceMotion ? { opacity: 0.35 } : { clipPath: clip }}
          >
            <path ref={pathRef} d={d} className="scroll-wave-line" />
          </m.svg>
          {!reduceMotion && (
            <m.span className="scroll-wave-head" style={{ x: headX, y: headY, opacity: headOpacity }} />
          )}
        </>
      )}
    </div>
  );
}

function AmbientDots() {
  return <div className="ambient-dots" aria-hidden="true" />;
}

function Reveal({
  children,
  className,
  delay = 0,
  blur = true,
  fastPaint = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  // `filter: blur()` cannot run on the compositor. Above-the-fold reveals skip it so they animate
  // with opacity + transform only; below-the-fold reveals keep the original blur-in effect.
  blur?: boolean;
  // Framer Motion renders a starting opacity of 0 as 0.001 so the browser still counts the content as
  // painted (needed for FCP/LCP of the hero). Below-the-fold reveals don't need that: they start at a true
  // 0, so tools such as axe treat them as invisible instead of scoring their half-faded text.
  fastPaint?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const [settled, setSettled] = useState(false);
  const hiddenOpacity = useMotionValue(0);

  const hiddenState = blur ? { opacity: 0, y: 22, filter: "blur(12px)" } : { opacity: 0, y: 22 };
  const shownState = blur ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 1, y: 0 };
  const startsAtTrueZero = !reduceMotion && !fastPaint;

  return (
    <m.div
      data-reveal=""
      className={`${className ?? ""}${settled ? " reveal-settled" : ""}`}
      {...(startsAtTrueZero ? { style: { opacity: hiddenOpacity } } : {})}
      initial={reduceMotion ? false : hiddenState}
      {...(reduceMotion ? {} : { whileInView: shownState })}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.64, delay, ease: [0.22, 0.68, 0, 1] }}
      onAnimationComplete={() => setSettled(true)}
    >
      {children}
    </m.div>
  );
}

function useTypingRole() {
  const reduceMotion = useReducedMotion();
  const [text, setText] = useState(roles[0] ?? "Full Stack Developer");

  useEffect(() => {
    if (reduceMotion) return;

    let roleIndex = 0;
    let currentText = "";
    let deleting = false;
    let timer = 0;

    const typeNext = () => {
      const currentRole = roles[roleIndex] ?? roles[0] ?? "Full Stack Developer";
      currentText = deleting
        ? currentRole.slice(0, Math.max(currentText.length - 1, 0))
        : currentRole.slice(0, currentText.length + 1);
      setText(currentText);

      if (!deleting && currentText === currentRole) {
        deleting = true;
        timer = window.setTimeout(typeNext, 1500);
        return;
      }

      if (deleting && currentText.length === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        timer = window.setTimeout(typeNext, 280);
        return;
      }

      timer = window.setTimeout(typeNext, deleting ? 38 : 72);
    };

    setText("");
    timer = window.setTimeout(typeNext, 180);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  return reduceMotion ? (roles[0] ?? "Full Stack Developer") : text;
}

function PortfolioNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("light");

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("portfolio-theme");
    const nextTheme = storedTheme === "dark" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.dataset["theme"] = nextTheme;
  }, []);

  const setLightTheme = (checked: boolean) => {
    const nextTheme = checked ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset["theme"] = nextTheme;
    window.localStorage.setItem("portfolio-theme", nextTheme);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="portfolio-header">
      <div className="portfolio-shell header-inner">
        <a className="brand-lockup" href="#home" aria-label={`${profileName}, home`} onClick={closeMenu}>
          <span className="brand-monogram" aria-hidden="true">SS</span>
          <span className="brand-name">Sidharth<span>.dev</span></span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Button asChild key={item.href} variant="ghost" className="nav-link">
              <a href={item.href}>{item.label}</a>
            </Button>
          ))}
        </nav>

        <div className="header-actions">
          <div className="theme-control">
            <Moon className="theme-icon" aria-hidden="true" />
            <Switch
              checked={theme === "light"}
              onCheckedChange={setLightTheme}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            />
            <Sun className="theme-icon" aria-hidden="true" />
          </div>
          <Button asChild variant="outline" className="header-cta">
            <a href="#contact">Let’s talk <ArrowUpRight aria-hidden="true" /></a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="mobile-menu-button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <m.nav
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="portfolio-shell mobile-nav-inner">
              {navigation.map((item) => (
                <Button asChild key={item.href} variant="ghost" className="mobile-nav-link">
                  <a href={item.href} onClick={closeMenu}>{item.label}<ArrowRight aria-hidden="true" /></a>
                </Button>
              ))}
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

const photoSources = ["/profile.webp", "/profile.png"];
// Intrinsic size of /profile.webp (3:4). Explicit width/height let the browser reserve space before the image loads.
const PHOTO_WIDTH = 720;
const PHOTO_HEIGHT = 960;
// Smaller files for narrow screens; only the WebP has resized variants, so the PNG fallback gets no srcset.
const photoSrcSet = "/profile-336.webp 336w, /profile-480.webp 480w, /profile.webp 720w";

function ProfilePhoto() {
  // Try the light WebP first, fall back to the PNG, and only then show the placeholder.
  const [sourceIndex, setSourceIndex] = useState(0);
  const imageSrc = photoSources[sourceIndex];

  return (
    <div className="portrait-frame">
      {imageSrc ? (
        <img
          key={imageSrc}
          className="portrait-image"
          src={imageSrc}
          srcSet={sourceIndex === 0 ? photoSrcSet : undefined}
          sizes={sourceIndex === 0 ? "(max-width: 680px) 40vw, 26rem" : undefined}
          width={PHOTO_WIDTH}
          height={PHOTO_HEIGHT}
          decoding="async"
          alt={`Portrait of ${profileName}`}
          fetchPriority="high"
          onError={() => setSourceIndex((index) => index + 1)}
        />
      ) : (
        <div className="portrait-fallback" aria-label={`${profileName} profile photo placeholder`}>
          <span>SS</span>
          <small>PHOTO</small>
        </div>
      )}
    </div>
  );
}

function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`social-links ${className}`}>
      {socialLinks.map(({ label, href, Icon }) => (
        <Button asChild key={label} variant="ghost" size="icon" className="social-button">
          <a href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
            <Icon aria-hidden="true" />
          </a>
        </Button>
      ))}
    </div>
  );
}

// Only this small component re-renders while typing, not the whole Hero.
function TypingRole() {
  const role = useTypingRole();

  return (
    <>
      <span>{role}</span>
      <span className="typing-caret" aria-hidden="true" />
    </>
  );
}

function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  // Pause the endless hero animations (portrait float, caret blink, scroll cue) while the hero is off screen.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      section.setAttribute("data-offscreen", entry && !entry.isIntersecting ? "true" : "false");
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="hero-section scroll-section" id="home" ref={sectionRef}>
      <div className="portfolio-shell hero-shell">
        <div className="hero-grid">
          <Reveal className="hero-photo-column" blur={false} fastPaint>
            <ProfilePhoto />
            <div className="portrait-caption"><span>Based in</span><strong>{location}</strong></div>
          </Reveal>

          <div className="hero-copy-column">
            <Reveal className="hero-identity" delay={0.08} blur={false} fastPaint>
              <p className="hero-kicker"><span className="status-mark" aria-hidden="true" /> OPEN TO OPPORTUNITIES</p>
              <p className="hero-greeting">Hi, I’m</p>
              <h1>{profileName}<span className="accent-dot">.</span></h1>
              <p className="hero-role"><TypingRole /></p>
            </Reveal>

            <Reveal className="hero-details" delay={0.14} blur={false} fastPaint>
              <p className="hero-description">BCA student building real-world web apps and learning the MERN stack.</p>
            </Reveal>
          </div>
        </div>

        <Button asChild variant="ghost" size="icon" className="scroll-cue">
          <a href="#about" aria-label="Scroll to About Me"><ArrowDown aria-hidden="true" /></a>
        </Button>
      </div>
    </section>
  );
}

function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  inline = false,
}: {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  inline?: boolean;
}) {
  return (
    <div className={inline ? "section-heading section-heading--inline" : "section-heading"}>
      <p className="section-eyebrow"><span>{index}</span>{eyebrow}</p>
      <h2>{title}<span className="accent-dot">.</span></h2>
      {description && <p className="section-intro">{description}</p>}
      <span className="heading-rule" aria-hidden="true" />
    </div>
  );
}

function About() {
  const facts = [
    { label: "Education", value: "BCA", Icon: GraduationCap },
    { label: "Location", value: location, Icon: MapPin },
    { label: "Focus", value: "Full Stack Web Development", Icon: Code2 },
    { label: "Open to", value: "Internships / Freelance", Icon: BriefcaseBusiness },
  ];
  const stats = [
    { value: "5+", label: "Projects" },
    { value: "01", label: "YouTube channel" },
    { value: "MERN", label: "Learning" },
  ];

  return (
    <section className="content-section scroll-section" id="about">
      <div className="portfolio-shell">
        <div className="about-grid">
          <Reveal className="about-copy" blur={false}>
            <SectionHeading inline index="01" eyebrow="A little about me" title="About Me" />
            <p>
              I’m a second-year BCA student who loves turning ideas into useful web experiences. I build with React and Supabase, explore the MERN stack, and share tech content through my YouTube channel, <strong>Exploit Metrix</strong>.
            </p>
            <p className="about-note"><span className="about-note-mark" aria-hidden="true">↗</span> Curious by nature. Building one project at a time.</p>
            <div className="stats-row">
              {stats.map((stat) => (
                <div className="stat-item" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="facts-panel" delay={0.08}>
            <div className="facts-heading"><span>QUICK FACTS</span><ArrowUpRight aria-hidden="true" /></div>
            <dl>
              {facts.map(({ label, value, Icon }) => (
                <div className="fact-row" key={label}>
                  <dt><Icon aria-hidden="true" />{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="content-section content-section-muted scroll-section" id="skills">
      <div className="portfolio-shell">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="The things I work with"
            title="Skills & Tools"
            description="A growing toolkit for designing, building, and shipping useful products."
          />
        </Reveal>
        <div className="skills-grid">
          {skillGroups.map((group, groupIndex) => (
            <Reveal className="skill-group" delay={groupIndex * 0.06} key={group.title}>
              <div className="skill-group-heading"><span className="skill-group-index">0{groupIndex + 1}</span><h3>{group.title}</h3></div>
              <div className="skill-list">
                {group.skills.map(({ name, Icon }) => (
                  <div className="skill-tile" key={name}>
                    <Icon aria-hidden="true" />
                    <span>{name}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectArtwork({ project }: { project: Project }) {
  const Icon = project.Icon;

  return (
    <div className={`project-art project-art--${project.visual}`} aria-hidden="true">
      {project.image ? (
        <img className="project-art-image" src={project.image} alt="" loading="lazy" />
      ) : (
      <div className="project-art-window">
        <div className="project-art-topline">
          <span className="project-art-mark"><Icon /></span>
          <span>{project.name}</span>
          <span className="project-art-menu">•••</span>
        </div>
        {project.visual === "habits" && (
          <div className="habit-preview">
            <div className="preview-copy"><span>WEEKLY CONSISTENCY</span><strong>5 day streak</strong></div>
            <div className="habit-bars"><i /><i /><i /><i /><i /><i /><i /></div>
          </div>
        )}
        {project.visual === "zoo" && (
          <div className="zoo-preview">
            <div className="zoo-map"><span /><span /><span /><span className="zoo-route" /></div>
            <div className="zoo-legend"><strong>Explore the park</strong><span>Animals · habitats · routes</span></div>
          </div>
        )}
        {project.visual === "services" && (
          <div className="services-preview">
            <div className="service-row"><span className="service-avatar">UX</span><span><strong>UI designer</strong><small>Remote · 3 days</small></span><b>Open</b></div>
            <div className="service-row"><span className="service-avatar">WD</span><span><strong>Web developer</strong><small>Flexible · 1 week</small></span><b>Open</b></div>
          </div>
        )}
        {project.visual === "workdone" && (
          <div className="workdone-preview">
            <div className="workdone-steps">
              <span>Crop</span><i />
              <span>Remove BG</span><i />
              <span>A4 Sheet</span>
            </div>
            <div className="workdone-button"><Zap aria-hidden="true" /> One Click</div>
          </div>
        )}
        {project.visual === "gesture" && (
          <div className="gesture-preview">
            <span className="gesture-orbit gesture-orbit--outer" />
            <span className="gesture-orbit gesture-orbit--inner" />
            <span className="gesture-center"><Hand aria-hidden="true" /></span>
            <span className="gesture-signal gesture-signal--one" />
            <span className="gesture-signal gesture-signal--two" />
            <span className="gesture-signal gesture-signal--three" />
          </div>
        )}
        {project.visual === "certificate" && (
          <div className="certificate-preview">
            <div className="certificate-lines"><span /><span /><span /></div>
            <div className="certificate-stamp"><Check aria-hidden="true" /><span>VERIFIED</span></div>
          </div>
        )}
      </div>
      )}
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal className="project-card-wrap" delay={(index % 3) * 0.06}>
      <article className="project-card">
        <ProjectArtwork project={project} />
        <div className="project-content">
          <div className="project-title-row"><h3>{project.name}</h3><span className="project-number">0{index + 1}</span></div>
          <p>{project.description}</p>
          <div className="tech-tags">
            {project.technologies.map((technology) => <span className="tech-tag" key={technology}>{technology}</span>)}
          </div>
          <div className="project-actions">
            {project.liveUrl && <Button asChild className="project-link project-link-primary">
              <a href={project.liveUrl} target="_blank" rel="noreferrer">Live Demo <ArrowUpRight aria-hidden="true" /></a>
            </Button>}
            <Button asChild variant="outline" className="project-link">
              <a href={project.githubUrl} target="_blank" rel="noreferrer"><Github aria-hidden="true" /> GitHub</a>
            </Button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function Projects() {
  return (
    <section className="content-section scroll-section" id="projects">
      <div className="portfolio-shell">
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="A few things I’ve built"
            title="Selected Projects"
            description="Projects shaped by curiosity, useful problems, and plenty of learning along the way."
          />
        </Reveal>
        <div className="projects-grid">
          {projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} />)}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="content-section contact-section scroll-section" id="contact">
      <div className="portfolio-shell">
        <div className="contact-grid">
          <Reveal className="contact-copy">
            <SectionHeading
              inline
              index="04"
              eyebrow="Let’s make something useful"
              title="Get In Touch"
              description="Have a project or opportunity? Let’s talk."
            />
            <p className="contact-lead">I’m open to internships, freelance opportunities, and thoughtful collaborations.</p>
            <a className="contact-detail" href="mailto:bcasidharth@gmail.com">
              <span className="contact-detail-icon"><Mail aria-hidden="true" /></span>
              <span><small>EMAIL</small><strong>bcasidharth@gmail.com</strong></span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            <a className="contact-detail" href="tel:+918707420785">
              <span className="contact-detail-icon"><Phone aria-hidden="true" /></span>
              <span><small>PHONE</small><strong>+91 78809 92379</strong></span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            <div className="contact-detail">
              <span className="contact-detail-icon"><MapPin aria-hidden="true" /></span>
              <span><small>LOCATION</small><strong>{location}</strong></span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="portfolio-footer">
      <div className="portfolio-shell footer-inner">
        <p>© 2026 {profileName}. Built with React &amp; Tailwind.</p>
        <SocialLinks className="footer-socials" />
        <Button asChild variant="ghost" className="back-to-top">
          <a href="#home">Back to top <ArrowUp aria-hidden="true" /></a>
        </Button>
      </div>
    </footer>
  );
}

export function PortfolioPage() {
  return (
    <LazyMotion features={domAnimation} strict>
      <div className="portfolio-page">
        <AmbientDots />
        <ScrollWave />
        <PortfolioNav />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </LazyMotion>
  );
}
