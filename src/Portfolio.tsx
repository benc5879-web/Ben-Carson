import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import DesignReel from "./DesignReel";
import {
  FaEnvelope, FaWhatsapp, FaBehance, FaGithub,
  FaLinkedinIn, FaXTwitter, FaInstagram,
} from "react-icons/fa6";
/* =====================================================================
   EDIT YOUR CONTENT HERE. Everything on the page comes from this block.
   ===================================================================== */
const SITE = {
  name: "Ben Carson",
  email: "bencarson4002@gmail.com", // <- change
  whatsapp: "254706898323", // <- country code + number, no "+" or spaces
  behance: "https://www.behance.net/bennybunch",
  github: "https://github.com/benc5879-web", // <- add https://github.com/benc5879-web here once your repo is public
  cv: "/Ben-Carson-CV.pdf",
  formEndpoint: "https://formspree.io/f/xaejplkl", // <- paste your Formspree URL, e.g. https://formspree.io/f/xaejplkl
  socials: [
    { label: "Instagram", href: "https://instagram.com/b.e.n.carson" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/benard-ogutu-76053640a/" },
    { label: "X", href: "https://x.com/BenCarsonxw3h" },
  ],
};

const social = (label: string) =>
  SITE.socials.find((s) => s.label === label)?.href;

const CONTACT_LINKS = [
  { label: "Email", href: `mailto:${SITE.email}`, Icon: FaEnvelope },
  { label: "WhatsApp", href: `https://wa.me/${SITE.whatsapp}`, Icon: FaWhatsapp },
  { label: "Behance", href: SITE.behance, Icon: FaBehance },
  { label: "GitHub", href: SITE.github, Icon: FaGithub },
  { label: "LinkedIn", href: social("LinkedIn"), Icon: FaLinkedinIn },
  { label: "X", href: social("X"), Icon: FaXTwitter },
  { label: "Instagram", href: social("Instagram"), Icon: FaInstagram },
].filter((l) => l.href);

function ContactIcons() {
  return (
    <div className="flex flex-wrap gap-3">
      {CONTACT_LINKS.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target={href?.startsWith("mailto:") ? undefined : "_blank"}
          rel="noreferrer"
          aria-label={label}
          title={label}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-indigo-900/20 bg-white text-xl text-indigo-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-indigo-900 hover:text-white"
        >
          <Icon />
        </a>
      ))}
    </div>
  );
}

const CATEGORIES = [
  "Web & Software",
  "Branding & Identity",
  "Graphic Design",
  "Photography",
  "Social Media & Campaigns",
  "Creative Projects",
] as const;
type Category = (typeof CATEGORIES)[number];

type Project = {
  id: string;
  title: string;
  category: Category;
  image?: string; // path or URL, leave empty for a placeholder
  alt: string;
  overview: string;
  approach: string;
  contribution: string;
  gallery?: string[];
};

// Add, edit or delete entries. Replace the placeholder text with your real details.
const PROJECTS: Project[] = [
   {
    id: "p1",
    title: "SYLMA Brand Identity",
    category: "Branding & Identity",
    image: "/images/projects/brand-identity-1.jpg",
    gallery: [
      "/images/projects/brand-identity-2.jpg",
            "/images/projects/brand-identity-3.jpg",
    ],
    alt: "SYLMA Fashion & Style brand identity with monogram and green-and-gold palette",
    overview: "A brand identity developed for SYLMA Fashion & Style. It combines an elegant monogram, refined typography and a rich green-and-gold colour palette to communicate confidence, elegance and quality, with a consistent brand presence across different applications.",
    approach: "I combined an elegant monogram, refined typography and a rich green-and-gold palette to create a sophisticated identity that communicates confidence, elegance and timeless style.",
    contribution: "Brand strategy, logo design, visual identity, typography and branding.",
  },
  { id: "p2",
     title: "Graphic Design",
      category: "Graphic Design",
      image: "/images/projects/graphic-design-1.jpg",
      gallery: [
        "/images/projects/graphic-design-2.jpg",
      ],
      alt: "Describe the image",
      overview: "A creative representation of my passion for graphic design, visual communication and digital creativity. This project showcases my identity as a designer, highlighting my commitment to developing meaningful, visually appealing and impactful designs.",
      approach: "My creative approach focuses on combining creativity, simplicity and strategic visual communication. I pay attention to colour, typography, layout and visual balance to create designs that are both aesthetically appealing and effective in communicating ideas.", 
      contribution: "Developing creative concepts, designing visual materials and applying graphic design principles to communicate ideas effectively. I took responsibility for the creative direction, visual composition and overall presentation, ensuring quality and consistency throughout the design process."
    },
    { id: "p3", 
      title: "In Action Photography", 
      category: "Photography", 
      image: "/images/projects/Photography-1.jpg",
      alt: "Describe the image",
       overview: "Add a short overview of this project.", 
       approach: "Explain your creative approach.", 
       contribution: "State what you did on this project." },
  { id: "p4", 
    title: "NET MINISTRIES TRUST", 
    category: "Social Media & Campaigns", 
    image: "/images/projects/Social Media-1.jpg",
        alt: "Describe the image", 
    overview: "Add a short overview of this project.", 
    approach: "Explain your creative approach.", 
    contribution: "State what you did on this project." },
  { id: "p5", 
    title: "Project title five", 
    category: "Creative Projects",
   image: "/images/projects/photography-1.jpg",
gallery: ["/images/projects/photography-2.jpg", "/images/projects/photography-3.jpg"],
     alt: "Describe the image",
      overview: "Add a short overview of this project.",
       approach: "Explain your creative approach.", 
       contribution: "State what you did on this project." },
  { id: "p6",
     title: "Project title six", 
    category: "Photography",
     alt: "Describe the image",
      overview: "Add a short overview of this project.", 
      approach: "Explain your creative approach.",
       contribution: "State what you did on this project." },
  {
    id: "p7",
    title: "NET Ministries Trust website rebuild",
    category: "Web & Software",
    image: "/images/projects/net-ministries-web-1.jpg",
    gallery: ["/images/projects/net-ministries-web-2.jpg"],
    alt: "Screenshot of the rebuilt NET Ministries Trust website",
    overview: "A rebuild and modernisation of the NET Ministries Trust website. The new version keeps the organisation's identity, logo and content, and adds the features the old site lacked. Currently in development.",
    approach: "I kept the brand and existing content recognisable, then rebuilt the site in React, TypeScript and Tailwind CSS with Supabase for data. Planned features: an admin dashboard and content management, events, a campus directory and giving that is ready for M-Pesa (Daraja).",
    contribution: "Planning, interface design and front-end development.",
  },
  {
    id: "p8",
    title: "Personal portfolio website",
    category: "Web & Software",
    image: "/images/projects/portfolio-site-1.png",
    gallery: ["/images/projects/portfolio-site-2.png", "/images/projects/portfolio-site-3.png"],
    alt: "Screenshot of Ben Carson's portfolio website",
    overview: "This website: a responsive portfolio that presents my design, development, photography and social media work in one place.",
    approach: "Built with React, TypeScript and Tailwind CSS on Vite. It has filterable project case studies, a project viewer, a contact form with validation, and keyboard and screen-reader friendly navigation.",
    contribution: "Design, content and development.",
  },
];

// Projects still holding placeholder text stay hidden until you fill them in.
const READY = PROJECTS.filter((p) => !p.overview.startsWith("Add a short") && !p.alt.startsWith("Describe"));
const READY_CATEGORIES = CATEGORIES.filter((c) => READY.some((p) => p.category === c));

const SOCIALS = [
  ...(SITE.github ? [{ label: "GitHub", href: SITE.github }] : []),
  ...SITE.socials,
];

const TOOLS = [
  { label: "Design and photography", items: ["Adobe Photoshop", "Adobe Illustrator", "Canva", "Lightroom"] },
  { label: "Development", items: ["JavaScript", "React", "HTML/CSS", "WordPress"] },
];

const SERVICES = [
  { title: "Graphic design and branding", items: ["Brand identity and logo design", "Corporate branding and visual identity systems", "Marketing and advertising design", "Posters, banners, brochures and publications"] },
  { title: "Web and software development", items: ["Website design and development", "Responsive user interfaces", "Web-based information and management systems", "Website maintenance and optimisation"] },
  { title: "Photography", items: ["Event and corporate photography", "Portrait and lifestyle photography", "Documentary and community photography", "Product photography and photo editing"] },
  { title: "Social media management", items: ["Content strategy and planning", "Content creation and graphic design", "Account and community management", "Campaigns and performance monitoring"] },
];

// Your four roles. Add a "tools" line to the developer role once you know your stack.
const ROLES = [
  { title: "Graphic Designer and Brand Identity Specialist", setting: "Freelance", summary: "I create visual identities and communication materials that help businesses, organisations and individuals look distinctive and professional.", points: ["Brand identity and logo design", "Corporate branding and visual identity systems", "Marketing and advertising design", "Posters, banners, brochures and publications", "Digital graphics and promotional materials", "Visual storytelling and creative direction"], tools: "Adobe Photoshop, Adobe Illustrator, Canva" },
  { title: "Software Developer and Digital Solutions Designer", setting: "Independent development projects", summary: "I build functional, user-centred digital solutions for practical communication, business and organisational needs.", points: ["Website design and development", "Responsive user interface development", "Web-based information and management systems", "Digital platforms for organisations and businesses", "UX and UI design", "Website maintenance, optimisation and improvement"], tools: "JavaScript, React, HTML/CSS, WordPress" },
  { title: "Photographer and Visual Storyteller", setting: "Independent photography practice", summary: "I capture authentic moments and produce high-quality images for individuals, organisations, events and brands.", points: ["Event and corporate photography", "Portrait and lifestyle photography", "Documentary and community photography", "Product and promotional photography", "Photo editing, retouching and post-production"], tools: "DSLR equipment, Adobe Photoshop, Lightroom" },
  { title: "Social Media Manager and Content Strategist", setting: "Freelance", summary: "I help brands and organisations strengthen their digital presence with content that shows their identity and connects with audiences.", points: ["Social media strategy and content planning", "Content creation and graphic design", "Account management and community engagement", "Campaign planning and promotional content", "Performance monitoring and content improvement"], tools: "Facebook, Instagram, LinkedIn, TikTok" },
];

// No dates or titles are invented. Add them yourself where you want them shown.
const INVOLVEMENT = [
  { title: "Creative design and visual communication", detail: "Graphic design and visual communication work. Lead Graphics Designer." },
  { title: "Bright Green Youth", detail: "Communication and digital strategist for a youth organisation." },
];

const VALUES = ["Creativity", "Excellence", "Integrity", "Leadership", "Purpose", "Service"];

const NAV = [
  ["About", "#about"],
  ["Services", "#services"],
  ["Work", "#work"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
];

/* ============================ Components ============================ */

function Img({ src, alt, className = "" }: { src?: string; alt: string; className?: string }) {
  if (src) return <img src={src} alt={alt} loading="lazy" className={`object-cover ${className}`} />;
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${alt}`}
      className={`flex items-end bg-[#e9e9e4] p-3 text-xs text-neutral-500 ${className}`}
      style={{ backgroundImage: "repeating-linear-gradient(135deg,#0000 0 10px,#00000008 10px 11px)" }}
    >
      Replace with your work
    </div>
  );
}


/* ===================== Look and feel: colours, fonts, motion ===================== */
function Styles() {
  return (
    <style>{`
.font-display{font-family:Poppins,ui-sans-serif,system-ui,sans-serif!important}
.font-body{font-family:Futura,"Futura PT","Jost","Century Gothic",ui-sans-serif,system-ui,sans-serif!important}
.bg-hero{background:radial-gradient(60% 55% at 88% 8%,rgba(255,153,0,.38),transparent 70%),radial-gradient(55% 60% at 4% 70%,rgba(0,0,153,.2),transparent 70%),linear-gradient(135deg,#EEF0FF,#FFF3DF)}
.bg-tools{background:linear-gradient(90deg,#00004d,#000099 55%,#3a1fb0)}
.bg-about{background:radial-gradient(rgba(0,0,153,.1) 1.3px,transparent 1.4px) 0 0/22px 22px,linear-gradient(135deg,#FFF3DC,#FFE0B0 60%,#FFD5A8)}
.bg-services{background:radial-gradient(rgba(0,0,153,.09) 1.3px,transparent 1.4px) 0 0/22px 22px,linear-gradient(160deg,#E2E5FF,#EFE6FF 50%,#FFE8C9)}
.bg-work{background:linear-gradient(180deg,#FFE8C9 0%,#E9EBFF 45%,#D9DCFF 100%)}
.bg-exp{background:radial-gradient(rgba(0,0,153,.08) 1.3px,transparent 1.4px) 0 0/22px 22px,linear-gradient(180deg,#D9DCFF,#FFF1DA)}
.bg-purpose{background:radial-gradient(50% 70% at 90% 0,rgba(255,153,0,.35),transparent 70%),linear-gradient(135deg,#00003a,#000099 60%,#4a1fa8)}
.bg-values{background:linear-gradient(120deg,#FF9900,#FFB84D 55%,#FFD79A)}
.bg-contact{background:linear-gradient(135deg,#DDE0FF,#FFE5C2)}
.bg-footer{background:linear-gradient(135deg,#0a0a1f,#00004d)}
@keyframes fadeout{to{opacity:0;visibility:hidden}}
.rv{opacity:0;transform:translateY(28px);transition:opacity .8s ease,transform .8s cubic-bezier(.2,.7,.2,1)}
.rv.in{opacity:1;transform:none}
.rv .draw{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.1s ease .35s}
.rv.in .draw{stroke-dashoffset:0}
.card-lift.rv{transition:opacity .8s ease,transform .3s ease,box-shadow .3s ease}
.card-lift.rv.in:hover{transform:translateY(-6px);box-shadow:8px 8px 0 rgba(0,0,153,.85)}
@keyframes popin{from{opacity:0;transform:translateY(18px) scale(.97)}to{opacity:1;transform:none}}
.pop-in{animation:popin .55s ease both}
@keyframes floaty{0%,100%{transform:translateY(0) rotate(-1.5deg)}50%{transform:translateY(-12px) rotate(1.5deg)}}
.float-slow{animation:floaty 6s ease-in-out infinite}
@keyframes curs{0%,100%{transform:translate(0,0)}25%{transform:translate(18px,34px)}50%{transform:translate(60px,8px)}75%{transform:translate(24px,-20px)}}
.cursor-float{animation:curs 9s ease-in-out infinite}
@keyframes handle{0%,100%{transform:scale(1)}50%{transform:scale(1.35)}}
.handle{background:#fff;border:1.5px solid #FF9900;animation:handle 2.4s ease-in-out infinite}
@keyframes drift{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(40px,30px) scale(1.12)}}
.blob{animation:drift 14s ease-in-out infinite}
@keyframes marq{to{transform:translateX(-50%)}}
.marquee-track{animation:marq 32s linear infinite}
.marquee:hover .marquee-track{animation-play-state:paused}
@keyframes spinr{to{transform:rotate(360deg)}}
.spin-slow{animation:spinr 40s linear infinite}
@keyframes toolsL{to{transform:translateX(-50%)}}
@keyframes toolsR{from{transform:translateX(-50%)}to{transform:none}}
.tools-fwd{animation:toolsL 34s linear infinite}
.tools-rev{animation:toolsR 38s linear infinite}
.tools-row:hover .tools-track{animation-play-state:paused}
.tools-mask{-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
.tool-icon{display:block;animation:bob 3s ease-in-out infinite}
.tool-chip:hover .tool-icon{animation:none;transform:rotate(-8deg) scale(1.15);transition:transform .25s ease}
@keyframes wapulse{0%{transform:scale(1);opacity:.55}100%{transform:scale(1.7);opacity:0}}
.wa-pulse::before{content:"";position:absolute;inset:0;border-radius:9999px;background:#25D366;z-index:-1;animation:wapulse 2s ease-out infinite}
@media (prefers-reduced-motion:reduce){
  .wa-pulse::before{animation:none}
  .tools-track{animation:none!important;flex-wrap:wrap;width:auto!important;padding:0 1.25rem}
  .tools-dup{display:none}
  .tool-icon{animation:none}
  .rv{opacity:1;transform:none;transition:none}
  .rv .draw{stroke-dashoffset:0;transition:none}
  .float-slow,.cursor-float,.handle,.blob,.marquee-track,.spin-slow,.pop-in{animation:none}
}
`}</style>
  );
}

function ScrollBar() {
  const [w, setW] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setW(h > 0 ? (window.scrollY / h) * 100 : 0);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-1">
      <div className="h-full bg-gradient-to-r from-navy to-orange" style={{ width: `${w}%` }} />
      <span className="absolute -top-0.5 h-2.5 w-2.5 bg-orange" style={{ left: `calc(${w}% - 5px)` }} />
    </div>
  );
}

function Blobs() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <span className="blob absolute -right-24 -top-24 h-96 w-96 rounded-full bg-orange/40 blur-3xl" />
      <span className="blob absolute -left-32 bottom-0 h-[26rem] w-[26rem] rounded-full bg-navy/20 blur-3xl [animation-delay:-6s]" />
    </div>
  );
}

function Title({ children, line = "#FF9900" }: { children: ReactNode; line?: string }) {
  return (
    <div data-rv>
      <h2 className="font-display text-4xl font-bold text-navy md:text-5xl">{children}</h2>
      <svg aria-hidden viewBox="0 0 220 16" className="mt-3 h-4 w-56">
        <path className="draw" pathLength={1} d="M3 10 C40 0 70 18 110 8 S180 3 217 9" fill="none" stroke={line} strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}

const TICKER = ["Brand identity", "Web development", "Photography", "Social media", "Campaigns", "Logo design", "UI design", "Visual storytelling"];
function Marquee() {
  const row = (k: string) => (
    <ul key={k} aria-hidden={k === "b"} className="flex shrink-0 items-center">
      {TICKER.map((t) => (
        <li key={t} className="flex items-center gap-6 pr-6 font-display text-lg font-semibold uppercase tracking-wider text-navy md:text-xl">
          {t}
          <span aria-hidden className="h-2.5 w-2.5 bg-navy" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee overflow-hidden bg-gradient-to-r from-orange via-[#FFB347] to-orange py-4">
      <div className="marquee-track flex w-max">{row("a")}{row("b")}</div>
    </div>
  );
}

function Loader() {
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setGone(true), 900);
    return () => clearTimeout(t);
  }, []);
  if (gone) return null;
  return (
    <div aria-hidden className="fixed inset-0 z-[100] grid place-items-center bg-navy animate-[fadeout_.4s_ease_.5s_forwards]">
      <p className="font-display text-4xl font-bold text-white md:text-6xl">
        Ben <span className="text-orange">Carson</span>
      </p>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-white/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
       <a href="#top" aria-label="Ben Carson, home"><img src="/images/logo.png" alt="B-Graphics logo" className="h-14 w-auto" /></a>
        <nav aria-label="Main" className="hidden gap-8 md:flex">
          {NAV.map(([l, h]) => (
            <a key={h} href={h} className="text-sm text-ink hover:text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange">{l}</a>
          ))}
        </nav>
        <button className="text-sm md:hidden" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="flex flex-col gap-4 border-t border-black/10 bg-white/95 px-5 py-5 md:hidden">
          {NAV.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="text-lg">{l}</a>
          ))}
        </nav>
      )}
    </header>
  );
}

/* Pen-tool motion, echoing the logo: a pen nib draws a curve, anchor squares pop in, a ring turns. */
function PenToolMotion() {
  const d = "M40 560 C260 300 420 700 640 430 S980 120 1160 260";
  const anchors: [number, number, string][] = [[40, 560, "0.6s"], [640, 430, "3.6s"], [1160, 260, "6.4s"]];
  return (
    <svg aria-hidden viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full">
      <style>{`
        .pen-line{stroke-dasharray:1;stroke-dashoffset:1;animation:pen-draw 6s .6s cubic-bezier(.42,0,.58,1) forwards}
        .pen-pop{opacity:0;transform-box:fill-box;transform-origin:center;animation:pen-pop .5s ease-out forwards}
        .pen-spin{transform-box:fill-box;transform-origin:center;animation:pen-spin 24s linear infinite}
        @keyframes pen-draw{to{stroke-dashoffset:0}}
        @keyframes pen-pop{from{opacity:0;transform:scale(0)}to{opacity:1;transform:scale(1)}}
        @keyframes pen-spin{to{transform:rotate(360deg)}}
        @media (prefers-reduced-motion:reduce){
          .pen-line{animation:none;stroke-dashoffset:0}
          .pen-pop{animation:none;opacity:1}
          .pen-spin{animation:none}
          .pen-nib{display:none}
        }
      `}</style>
      <path className="pen-line" d={d} pathLength={1} fill="none" stroke="#000099" strokeOpacity=".3" strokeWidth="2" />
      <g className="pen-pop" style={{ animationDelay: "3.8s" }} stroke="#000099" strokeOpacity=".4" strokeWidth="1">
        <line x1="420" y1="700" x2="860" y2="160" strokeDasharray="4 4" />
        <circle cx="420" cy="700" r="5" fill="#F7F7F5" />
        <circle cx="860" cy="160" r="5" fill="#F7F7F5" />
      </g>
      {anchors.map(([x, y, t]) => (
        <rect key={t} className="pen-pop" style={{ animationDelay: t }} x={x - 6} y={y - 6} width="12" height="12" fill="#FF9900" />
      ))}
      <g className="pen-nib">
        <polygon points="24,0 -12,-12 -6,0 -12,12" fill="#000099" />
        <circle cx="-1" cy="0" r="2.5" fill="#FF9900" />
        <animateMotion path={d} rotate="auto" dur="6s" begin="0.6s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines=".42 0 .58 1" />
      </g>
    </svg>
  );
}

function Hero() {
  return (
    <div className="bg-hero relative overflow-hidden"><Blobs /><section id="top" className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-24 pt-36 md:grid-cols-12 md:pt-44">
      <PenToolMotion />
      <div className="relative md:col-span-7">
        <p className="mb-8 flex items-center gap-4 text-sm tracking-wide text-neutral-600">
          <span aria-hidden className="h-px w-10 bg-orange" />
          Graphic designer, software developer, photographer and social media manager
        </p>
        <h1 className="font-display text-[clamp(3.5rem,9vw,7.5rem)] font-extrabold leading-[0.95] tracking-tight text-navy">
          Ben<br /><span className="bg-gradient-to-r from-navy via-[#6a2fd6] to-orange bg-clip-text text-transparent">Carson</span>
        </h1>
        <p className="mt-10 max-w-lg font-display text-xl font-semibold leading-snug text-ink md:text-2xl">
          I design impactful brands and build digital experiences.
        </p>
        <p className="mt-5 max-w-md leading-relaxed text-neutral-600">
          Specialising in graphic design, web development, professional photography and social media management, I turn ideas into meaningful visual and digital solutions. Open to full-time opportunities, freelance projects and collaborations.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href="#work" className="bg-navy px-8 py-3.5 font-display font-medium text-white shadow-[5px_5px_0_#FF9900] transition-all hover:-translate-y-0.5 hover:bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange">View my work</a>
          <a href="#contact" className="border-b-2 border-orange pb-1 font-medium text-ink transition-colors hover:text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy">Hire me</a>
        </div>
      </div>
      <div className="relative md:col-span-5">
        <div aria-hidden className="absolute -bottom-5 -left-5 h-full w-full border border-orange">
          {["-left-[5px] -top-[5px]", "left-[calc(50%-5px)] -top-[5px]", "-right-[5px] -top-[5px]", "-left-[5px] top-[calc(50%-5px)]", "-right-[5px] top-[calc(50%-5px)]", "-bottom-[5px] -left-[5px]", "-bottom-[5px] left-[calc(50%-5px)]", "-bottom-[5px] -right-[5px]"].map((c) => (
            <span key={c} className={`handle absolute h-2.5 w-2.5 ${c}`} />
          ))}
        </div>
        <Img src="/images/portrait.jpg" alt="Portrait of Ben Carson" className="relative aspect-[4/5] w-full object-top" />
        <div aria-hidden className="float-slow absolute -bottom-12 -right-4 z-10 hidden w-44 bg-white p-2 shadow-[6px_6px_0_#000099] sm:block">
          <div className="flex h-14"><span className="flex-1 bg-navy" /><span className="flex-1 bg-orange" /><span className="flex-1 bg-[#FFF1D6]" /><span className="flex-1 bg-[#6a2fd6]" /></div>
          <p className="mt-1.5 font-display text-[10px] font-semibold tracking-wider text-ink">BRAND PALETTE · 000099 / FF9900</p>
        </div>
        <div aria-hidden className="cursor-float absolute -left-5 top-24 z-10 hidden items-start gap-1 sm:flex">
          <svg viewBox="0 0 24 24" className="h-7 w-7 drop-shadow"><path d="M3 2l17 8-7.5 2L9 20z" fill="#000099" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" /></svg>
          <span className="mt-4 bg-orange px-2 py-0.5 font-display text-xs font-semibold text-ink">Ben</span>
        </div>
        <svg aria-hidden viewBox="0 0 120 120" className="pointer-events-none absolute -right-8 -top-8 h-28 w-28">
          <g className="pen-spin">
            <circle cx="60" cy="60" r="48" fill="none" stroke="#000099" strokeWidth="2" />
            <rect x="55" y="7" width="10" height="10" fill="#000099" />
            <rect x="103" y="55" width="10" height="10" fill="#FF9900" />
          </g>
        </svg>
      </div>
    </section></div>
  );
}

/* Tool icons: drawn as inline SVG so they need no image files. */
const badge = (bg: string, fg: string, text: string) => (
  <svg aria-hidden viewBox="0 0 48 48" className="h-10 w-10">
    <rect x="1.5" y="1.5" width="45" height="45" rx="9" fill={bg} stroke={fg} strokeWidth="2.5" />
    <text x="24" y="31" textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="20" fill={fg}>{text}</text>
  </svg>
);

const TOOL_ICONS: Record<string, ReactNode> = {
  "Adobe Photoshop": badge("#001E36", "#31A8FF", "Ps"),
  "Adobe Illustrator": badge("#330000", "#FF9A00", "Ai"),
  Lightroom: badge("#001A2E", "#74C7FF", "Lr"),
  Canva: (
    <svg aria-hidden viewBox="0 0 48 48" className="h-10 w-10">
      <defs><linearGradient id="canva-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#00C4CC" /><stop offset="1" stopColor="#7D2AE8" /></linearGradient></defs>
      <circle cx="24" cy="24" r="22.5" fill="url(#canva-g)" />
      <text x="24" y="32" textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="23" fill="#fff">C</text>
    </svg>
  ),
  JavaScript: (
    <svg aria-hidden viewBox="0 0 48 48" className="h-10 w-10">
      <rect x="1.5" y="1.5" width="45" height="45" rx="6" fill="#F7DF1E" />
      <text x="43" y="43" textAnchor="end" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="19" fill="#111">JS</text>
    </svg>
  ),
  React: (
    <svg aria-hidden viewBox="0 0 48 48" className="h-10 w-10">
      <rect x="1.5" y="1.5" width="45" height="45" rx="9" fill="#20232A" />
      <g fill="none" stroke="#61DAFB" strokeWidth="2">
        <ellipse cx="24" cy="24" rx="15" ry="5.8" />
        <ellipse cx="24" cy="24" rx="15" ry="5.8" transform="rotate(60 24 24)" />
        <ellipse cx="24" cy="24" rx="15" ry="5.8" transform="rotate(120 24 24)" />
      </g>
      <circle cx="24" cy="24" r="2.6" fill="#61DAFB" />
    </svg>
  ),
  "HTML/CSS": (
    <svg aria-hidden viewBox="0 0 48 48" className="h-10 w-10">
      <rect x="1.5" y="1.5" width="45" height="45" rx="9" fill="#E44D26" />
      <text x="24" y="31" textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="19" fill="#fff">{"</>"}</text>
    </svg>
  ),
  WordPress: (
    <svg aria-hidden viewBox="0 0 48 48" className="h-10 w-10">
      <circle cx="24" cy="24" r="22.5" fill="#21759B" />
      <circle cx="24" cy="24" r="18" fill="none" stroke="#fff" strokeWidth="2" />
      <text x="24" y="31" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="700" fontSize="22" fill="#fff">W</text>
    </svg>
  ),
};

function ToolChip({ name, delay, dup }: { name: string; delay: number; dup: boolean }) {
  return (
    <li className={`tool-chip flex items-center gap-3 rounded-full bg-white/10 py-2 pl-2 pr-6 ring-1 ring-white/20 backdrop-blur transition-colors hover:bg-white/20 hover:ring-orange ${dup ? "tools-dup" : ""}`}>
      <span className="tool-icon" style={{ animationDelay: `${delay}s` }}>{TOOL_ICONS[name]}</span>
      <span className="whitespace-nowrap font-display text-lg font-semibold">{name}</span>
    </li>
  );
}

function ToolRow({ group, reverse }: { group: (typeof TOOLS)[number]; reverse: boolean }) {
  // Three copies per set, two sets per track, so the loop is seamless on wide screens.
  const set = (s: number) => (
    <ul key={s} className={`flex shrink-0 gap-4 pr-4 ${s === 1 ? "tools-dup" : ""}`}>
      {[0, 1, 2].flatMap((c) => group.items.map((n, i) => (
        <ToolChip key={`${c}-${n}`} name={n} delay={(c * group.items.length + i) * 0.25} dup={c > 0} />
      )))}
    </ul>
  );
  return (
    <div className="tools-row">
      <p className="mx-auto max-w-6xl px-5 text-sm text-white/70">{group.label}</p>
      <ul className="sr-only">{group.items.map((n) => <li key={n}>{n}</li>)}</ul>
      <div aria-hidden className="tools-mask mt-3 overflow-hidden">
        <div className={`tools-track flex w-max ${reverse ? "tools-rev" : "tools-fwd"}`}>{set(0)}{set(1)}</div>
      </div>
    </div>
  );
}

function Tools() {
  return (
    <section aria-label="Tools I use" className="bg-tools space-y-8 py-12 text-white">
      {TOOLS.map((g, i) => <ToolRow key={g.label} group={g} reverse={i % 2 === 1} />)}
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-about py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-12">
        <Img src="/images/about.jpg" alt="Ben Carson at work" className="aspect-square w-full shadow-[14px_14px_0_#000099] md:col-span-5" />
        <div data-rv className="md:col-span-7">
          <Title>About me</Title>
          <div className="mt-6 max-w-prose space-y-4 text-lg leading-relaxed text-neutral-800">
            <p>I am a graphic designer and software developer. I build brand identities and the websites that carry them, create campaign and social media visuals, and photograph events and people.</p>
            <p>I have led graphics and publicity for student and community organisations, so I am used to turning a brief into finished work on a deadline, and keeping a brand consistent across posters, social posts and print.</p>
            <p>Based in Kenya. Available for full-time roles, freelance projects and collaborations.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="bg-services relative overflow-hidden"><div className="mx-auto max-w-6xl px-5 py-24">
      <Title>What I do</Title>
      <div className="mt-12 grid gap-x-12 gap-y-14 md:grid-cols-2">
        {SERVICES.map((s, i) => (
          <div key={s.title} data-rv className="card-lift border-t-4 border-orange bg-white/60 p-6 backdrop-blur">
            <span className="font-display text-sm font-bold text-orange">0{i + 1}</span>
            <h3 className="font-display text-2xl font-bold">{s.title}</h3>
            <ul className="mt-4 space-y-2 text-neutral-700">
              {s.items.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div></section>
  );
}

function ProjectModal({ p, onClose }: { p: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [onClose]);
  return (
    <div role="dialog" aria-modal="true" aria-label={p.title} className="fixed inset-0 z-[80] overflow-y-auto bg-ink/80 p-4" onClick={onClose}>
      <div className="mx-auto my-8 max-w-4xl bg-paper p-6 md:p-10" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-neutral-600">{p.category}</p>
            <h3 className="font-display text-3xl font-bold text-navy md:text-4xl">{p.title}</h3>
          </div>
          <button autoFocus onClick={onClose} className="shrink-0 border border-ink px-3 py-1 text-sm">Close</button>
        </div>
<Img src={p.image} alt={p.alt} className="mt-6 max-h-[70vh] w-full bg-[#e9e9e4] !object-contain" />
        <dl className="mt-8 grid gap-6 md:grid-cols-3">
          {[["Overview", p.overview], ["Creative approach", p.approach], ["My contribution", p.contribution]].map(([t, d]) => (
            <div key={t}><dt className="font-bold text-navy">{t}</dt><dd className="mt-2 text-neutral-700">{d}</dd></div>
          ))}
        </dl>
        {p.gallery?.length ? (
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {p.gallery.map((g, i) => <Img key={g} src={g} alt={`${p.title} image ${i + 2}`} className="aspect-[4/3] w-full" />)}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function Work() {
  const [filter, setFilter] = useState<"All" | Category>("All");
  const [active, setActive] = useState<Project | null>(null);
  const shown = useMemo(() => READY.filter((p) => filter === "All" || p.category === filter), [filter]);
  return (
    <section id="work" className="bg-work py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Title>Selected work</Title>
          <a href={SITE.behance} target="_blank" rel="noreferrer" className="border-b-2 border-orange pb-1 font-medium">Explore more on Behance</a>
        </div>
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {(["All", ...READY_CATEGORIES] as const).map((c) => (
            <button key={c} aria-pressed={filter === c} onClick={() => setFilter(c)}
              className={`px-4 py-2 text-sm font-medium transition-colors ${filter === c ? "bg-navy text-white" : "bg-white/70 text-ink hover:bg-orange/40"}`}>{c}</button>
          ))}
        </div>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, i) => (
            <li key={p.id} style={{ animationDelay: `${i * 80}ms` }} className={`pop-in ${i % 5 === 0 ? "lg:col-span-2" : ""}`}>
              <button onClick={() => setActive(p)} className="group block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange">
                <div className="overflow-hidden transition-shadow duration-300 group-hover:shadow-[10px_10px_0_#FF9900]">
                  <Img src={p.image} alt={p.alt} className={`w-full transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none ${i % 5 === 0 ? "aspect-[2/1]" : "aspect-[4/3]"}`} />
                </div>
                <p className="mt-3 text-sm text-neutral-600">{p.category}</p>
                <p className="font-display text-xl font-bold group-hover:text-navy">{p.title}</p>
              </button>
            </li>
          ))}
        </ul>
        {shown.length === 0 && <p className="mt-10 text-neutral-600">No projects in this category yet.</p>}
      </div>
      {active && <ProjectModal p={active} onClose={() => setActive(null)} />}
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="bg-exp relative overflow-hidden"><div className="mx-auto max-w-6xl px-5 py-24">
      <Title>Experience</Title>
      <div className="mt-12 grid gap-x-12 gap-y-14 md:grid-cols-2">
        {ROLES.map((e) => (
          <article key={e.title} data-rv className="card-lift border-t-4 border-navy bg-white/70 p-6 backdrop-blur">
            <p className="text-sm text-neutral-600">{e.setting}</p>
            <h3 className="mt-1 font-display text-2xl font-bold">{e.title}</h3>
            <p className="mt-3 max-w-prose text-neutral-700">{e.summary}</p>
            <ul className="mt-4 list-disc space-y-1 pl-5 text-neutral-700">
              {e.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            {e.tools && <p className="mt-4 text-sm text-neutral-600"><span className="font-medium text-ink">Tools:</span> {e.tools}</p>}
          </article>
        ))}
      </div>
      <h3 className="mt-20 font-display text-2xl font-bold text-navy">Organisations I have worked with</h3>
      <ol className="mt-6 border-l-2 border-navy">
        {INVOLVEMENT.map((e) => (
          <li key={e.title} className="relative pb-8 pl-8 last:pb-0">
            <span aria-hidden className="absolute -left-[7px] top-2 h-3 w-3 bg-orange" />
            <h4 className="font-display text-xl font-bold">{e.title}</h4>
            <p className="mt-1 max-w-prose text-neutral-700">{e.detail}</p>
          </li>
        ))}
      </ol>
      <div className="mt-12">
        {SITE.cv ? (
          <a href={SITE.cv} download className="inline-block bg-navy px-6 py-3 font-display font-medium text-white shadow-[5px_5px_0_#FF9900] transition-transform hover:-translate-y-0.5">Download my CV</a>
        ) : (
          <p className="text-neutral-600">CV coming soon. Set <code>SITE.cv</code> to add a download link.</p>
        )}
      </div>
    </div></section>
  );
}

function Purpose() {
  return (
    <section className="bg-purpose relative overflow-hidden py-28 text-white">
      <svg aria-hidden viewBox="0 0 400 400" className="spin-slow pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] opacity-40">
        <circle cx="200" cy="200" r="170" fill="none" stroke="#FF9900" strokeWidth="2" strokeDasharray="6 10" />
        <rect x="190" y="25" width="20" height="20" fill="#FF9900" />
        <rect x="355" y="190" width="20" height="20" fill="#fff" />
      </svg>
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-12">
        <div className="md:col-span-7">
          <h2 data-rv className="font-display text-4xl font-bold leading-tight md:text-6xl">Design that helps people understand your message.</h2>
          <p className="mt-8 max-w-prose text-lg text-white/85">
            I enjoy working with churches, youth groups, non-profits and small businesses, where clear visuals help people understand an organisation and take part in what it does.
          </p>
        </div>
        <Img src="/images/purpose.jpg" alt="Describe what the photo shows" className="aspect-[4/5] w-full md:col-span-5" />
      </div>
    </section>
  );
}

function Values() {
  return (
    <section className="bg-values relative overflow-hidden"><div className="mx-auto max-w-6xl px-5 py-24">
      <Title line="#000099">Values</Title>
      <ul className="mt-10 divide-y divide-navy/25 border-y border-navy/25">
        {VALUES.map((v) => (
          <li key={v} data-rv className="cursor-default py-4 font-display text-4xl font-bold text-navy transition-all duration-300 hover:translate-x-4 hover:text-white md:text-6xl">{v}</li>
        ))}
      </ul>
    </div></section>
  );
}

type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

function Contact() {
  const [f, setF] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error" | "unconfigured">("idle");

  const validate = (): Errors => {
    const e: Errors = {};
    if (!f.name.trim()) e.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Enter a valid email address.";
    if (!f.subject.trim()) e.subject = "Enter a subject.";
    if (f.message.trim().length < 10) e.message = "Write at least 10 characters.";
    return e;
  };

  async function submit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    if (!SITE.formEndpoint) { setStatus("unconfigured"); return; }
    setStatus("sending");
    try {
      const r = await fetch(SITE.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ ...f, _subject: `Portfolio message: ${f.subject}` }) });
      if (!r.ok) throw new Error();
      setStatus("sent");
      setF({ name: "", email: "", subject: "", message: "" });
    } catch { setStatus("error"); }
  }

  const field = (k: keyof typeof f, label: string, type = "text") => (
    <div>
      <label htmlFor={k} className="block text-sm font-medium">{label}</label>
      {k === "message" ? (
        <textarea id={k} rows={5} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-invalid={!!errors[k]} aria-describedby={`${k}-err`} className="mt-1 w-full border border-ink/30 bg-white p-3 focus:border-navy focus:outline-none" />
      ) : (
        <input id={k} type={type} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-invalid={!!errors[k]} aria-describedby={`${k}-err`} className="mt-1 w-full border border-ink/30 bg-white p-3 focus:border-navy focus:outline-none" />
      )}
      <p id={`${k}-err`} className="mt-1 text-sm text-red-700">{errors[k]}</p>
    </div>
  );

  return (
    <section id="contact" className="bg-contact relative overflow-hidden py-24"><Blobs />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-12">
        <div className="md:col-span-5">
          <h2 data-rv className="font-display text-4xl font-bold leading-tight text-navy md:text-5xl">Have an idea? Let's create something meaningful.</h2>
         <div className="mt-8">
  <ContactIcons />
</div>
        </div>
        <form onSubmit={submit} noValidate className="space-y-5 md:col-span-7">
          {field("name", "Name")}
          {field("email", "Email", "email")}
          {field("subject", "Subject")}
          {field("message", "Message")}
          <button disabled={status === "sending"} className="bg-orange px-8 py-3 font-display font-semibold text-ink shadow-[5px_5px_0_#000099] transition-transform hover:-translate-y-0.5 disabled:opacity-60">
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          <p role="status" aria-live="polite" className="text-sm">
            {status === "sent" && "Message sent. Thank you, I will reply soon."}
            {status === "error" && "The message was not sent. Try again, or email me directly."}
            {status === "unconfigured" && (<>The form is not connected yet, so nothing was sent. Email me at <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a> instead.</>)}
          </p>
        </form>
      </div>
    </section>
  );
}

const YEAR = new Date().getFullYear();

function Footer() {
  return (
    <footer className="bg-footer py-14 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 md:flex-row md:justify-between">
        <div>
          <p className="font-display text-2xl font-bold">Ben Carson</p>
          <p className="mt-1 text-white/70">Creativity. Communication. Impact.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          {NAV.map(([l, h]) => <a key={h} href={h} className="hover:text-orange">{l}</a>)}
          <a href={SITE.behance} target="_blank" rel="noreferrer" className="hover:text-orange">Behance</a>
          {SOCIALS.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:text-orange">{s.label}</a>)}
        </nav>
      </div>
      <p className="mx-auto mt-10 max-w-6xl px-5 text-sm text-white/60">© {YEAR} Ben Carson</p>
    </footer>
  );
}

function WhatsAppFloat() {
  const href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hello Ben, I saw your portfolio and would like to talk about a project.")}`;
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label="Chat with Ben on WhatsApp" className="group fixed bottom-24 right-6 z-40 flex items-center gap-3">
      <span className="pointer-events-none translate-x-2 whitespace-nowrap rounded-full bg-white px-4 py-2 font-display text-sm font-medium text-ink opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
        Chat on WhatsApp
      </span>
      <span className="wa-pulse relative isolate grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_6px_18px_rgba(0,0,0,.25)] transition-transform duration-300 group-hover:scale-110">
        <svg aria-hidden viewBox="0 0 24 24" className="h-8 w-8 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
      </span>
    </a>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  if (!show) return null;
  return (
    <button aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="fixed bottom-6 right-6 z-40 bg-navy px-4 py-3 text-white hover:bg-orange hover:text-ink">
      Top
    </button>
  );
}

export default function Portfolio() {
  useEffect(() => {
    document.title = "Ben Carson | Creative Designer, Photographer and Digital Communicator";
    // Scroll reveal: elements marked data-rv fade up as they enter the screen.
    const els = Array.from(document.querySelectorAll("[data-rv]"));
    els.forEach((el) => el.classList.add("rv"));
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div className="bg-[#F1F2FF] font-body text-ink">
      <Styles />
      <ScrollBar />
      <Loader />
      <Header />
      <main>
        <Hero />
        <Tools />
        <Marquee />
        <About />
        <Services />
        <Work />
        <DesignReel />
        <Experience />
        <Purpose />
        <Values />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <WhatsAppFloat />
    </div>
  );
}
