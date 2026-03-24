import { useState, useEffect, useRef, type ReactNode, type CSSProperties } from "react";
import { Play, Globe, Users, Video, ExternalLink, ChevronRight } from "lucide-react";

/* ── Section Indicator (fading top label) ── */
const SECTION_LABELS: Record<string, string> = {
  metrics:    "Proof Points",
  about:      "About",
  coverage:   "Language Coverage",
  streams:    "Content Highlights",
  streamers:  "Streamers",
  influencers:"Influencers",
  product:    "Core Product",
  commercial: "Commercial Packages",
  impact:     "Expected Impact",
  contact:    "Contact",
};

function SectionIndicator() {
  const [label, setLabel]       = useState("");
  const [visible, setVisible]   = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const ids = Object.keys(SECTION_LABELS);
    const observers: IntersectionObserver[] = [];

    ids.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setLabel(SECTION_LABELS[id]);
            setVisible(true);
            if (timerRef.current) clearTimeout(timerRef.current);
            timerRef.current = setTimeout(() => setVisible(false), 1800);
          }
        },
        { threshold: 0.18 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      observers.forEach(o => o.disconnect());
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div
      className="fixed left-0 right-0 z-40 flex justify-center pointer-events-none"
      style={{ top: "80px" }}
    >
      <div
        style={{
          transition: "opacity 0.5s ease, transform 0.5s ease",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(-8px)",
          background: "rgba(0,10,30,0.72)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(0,198,255,0.18)",
          borderRadius: "999px",
          padding: "5px 18px",
          fontSize: "11px",
          fontWeight: 700,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "#00C6FF",
        }}
      >
        {label}
      </div>
    </div>
  );
}

/* ── Cursor Glow Spotlight ── */
function CursorGlow() {
  const [pos, setPos] = useState({ x: -1000, y: -1000 });
  useEffect(() => {
    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[1]"
      style={{ overflow: "hidden" }}
    >
      <div
        className="absolute rounded-full"
        style={{
          width: 700,
          height: 700,
          left: pos.x - 350,
          top: pos.y - 350,
          background: "radial-gradient(circle, rgba(0,198,255,0.055) 0%, transparent 70%)",
          transition: "left 0.12s ease-out, top 0.12s ease-out",
        }}
      />
    </div>
  );
}

/* ── 3D Tilt Card ── */
function TiltCard({ children, className = "", style = {} }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [hovered, setHovered] = useState(false);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    setTilt({ rx: (y - 0.5) * -14, ry: (x - 0.5) * 14, gx: x * 100, gy: y * 100 });
  };
  const onLeave = () => { setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 }); setHovered(false); };
  const onEnter = () => setHovered(true);

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} onMouseEnter={onEnter} style={{ perspective: 900 }}>
      <div
        className={`relative ${className}`}
        style={{
          ...style,
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) ${hovered ? "scale(1.02)" : "scale(1)"}`,
          transition: hovered ? "transform 0.08s ease-out" : "transform 0.4s ease-out",
        }}
      >
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none z-10"
          style={{
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(0,198,255,0.1) 0%, transparent 55%)`,
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.3s",
          }}
        />
        {children}
      </div>
    </div>
  );
}

/* ── Typewriter ── */
function Typewriter({ text, speed = 42, className = "" }: { text: string; speed?: number; className?: string }) {
  const [shown, setShown] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(true);
  useEffect(() => {
    if (shown >= text.length) return;
    const t = setTimeout(() => setShown((s) => s + 1), speed);
    return () => clearTimeout(t);
  }, [shown, text, speed]);
  useEffect(() => {
    const t = setInterval(() => setCursorVisible((v) => !v), 530);
    return () => clearInterval(t);
  }, []);
  const done = shown >= text.length;
  return (
    <span className={className}>
      {text.slice(0, shown)}
      {!done && (
        <span style={{ opacity: cursorVisible ? 1 : 0, color: "#00C6FF", transition: "opacity 0.05s" }}>|</span>
      )}
    </span>
  );
}

/* ── Floating Particles ── */
const PARTICLES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  size: 2 + Math.random() * 2.5,
  x: Math.random() * 100,
  y: Math.random() * 100,
  dur: 6 + Math.random() * 10,
  delay: Math.random() * -12,
  opacity: 0.15 + Math.random() * 0.3,
}));

function FloatingParticles() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            background: p.id % 3 === 0 ? "#a78bfa" : p.id % 3 === 1 ? "#00C6FF" : "#f59e0b",
            opacity: p.opacity,
            animation: `floatParticle ${p.dur}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

/* ── Scroll Progress Bar ── */
function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const el = document.documentElement;
      const scrolled = el.scrollTop;
      const total = el.scrollHeight - el.clientHeight;
      setProgress(total > 0 ? (scrolled / total) * 100 : 0);
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent pointer-events-none">
      <div
        className="h-full transition-none"
        style={{
          width: `${progress}%`,
          background: "linear-gradient(90deg, #00C6FF, #0072FF, #a78bfa)",
        }}
      />
    </div>
  );
}

/* ── Animated Counter ── */
function AnimatedNumber({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          const duration = 1600;
          const start = performance.now();
          const tick = (now: number) => {
            const elapsed = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - elapsed, 3);
            setDisplay(Math.round(eased * target));
            if (elapsed < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

/* ── AnimatedNumberCustom (with display formatter) ── */
function AnimatedNumberCustom({ target, display }: { target: number; display: (n: number) => string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !done.current) {
          done.current = true;
          const dur = 1600;
          const t0 = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - t0) / dur, 1);
            const e = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(e * target));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);
  return <span ref={ref}>{display(val)}</span>;
}

/* ── Market Filter Pills ── */
function FilterPills({ options, active, onChange }: { options: string[]; active: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-wrap justify-center gap-2 mb-10">
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className="px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200"
          style={
            active === opt
              ? { background: "linear-gradient(135deg, #00C6FF, #0072FF)", color: "#fff", boxShadow: "0 0 20px rgba(0,198,255,0.3)" }
              : { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "hsl(var(--muted-foreground))" }
          }
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

/* ── Fade-in on scroll ── */
function FadeIn({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ── Scrollspy active section ── */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const observers = ids.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { rootMargin: "-40% 0px -55% 0px" },
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, [ids]);
  return active;
}

const SOCIAL_COLORS: Record<string, string> = {
  IG:   "#E1306C",
  TT:   "#69C9D0",
  YT:   "#ff4444",
  Kick: "#53fc18",
};

const streamers = [
  {
    name: "Juanma Castillo",
    age: 21,
    description: "Influencer & content creator specialising in fashion, beauty pageants, European landmarks, and lifestyle. Occasional model.",
    instagram: "https://www.instagram.com/juanmacastilloo",
    kick: "juanmacastilloo",
    flag: "🇪🇸",
    market: "Spanish",
    social: [
      { p: "IG", c: "128K" },
      { p: "TT", c: "291K" },
    ],
    stats: [
      { label: "Niche", value: "Fashion & Lifestyle" },
      { label: "Market", value: "Spanish GEO" },
      { label: "Platform", value: "Kick + IG" },
    ],
  },
  {
    name: "Manny Fresh",
    age: 25,
    description: "Adrenaline, bikes, and travel. Brought American culture to Italy. One solo track hit 100M+ views. Owns his own clothing brand.",
    instagram: "https://www.instagram.com/manny_fressh",
    kick: "mannyfreshh",
    flag: "🇨🇭",
    market: "English / Italian",
    social: [
      { p: "IG", c: "155K" },
      { p: "YT", c: "320K" },
    ],
    stats: [
      { label: "Track Views", value: "100M+" },
      { label: "Niche", value: "Music & Travel" },
      { label: "Market", value: "EN / IT GEOs" },
    ],
  },
  {
    name: "Christian Urena",
    age: 23,
    description: "Social media professional creating TikTok family content and gym lifestyle videos. Subscriber count is now a personal achievement milestone.",
    instagram: "https://www.instagram.com/uree23",
    kick: "christianurena",
    flag: "🇪🇸",
    market: "Spanish",
    social: [
      { p: "TT", c: "323K" },
      { p: "IG", c: "50K" },
    ],
    stats: [
      { label: "Platform", value: "TikTok + Kick" },
      { label: "Niche", value: "Family & Gym" },
      { label: "Market", value: "Spanish GEO" },
    ],
  },
  {
    name: "Yaya Sillaah",
    age: 20,
    description: "Former football player turned boxing & gym enthusiast. Creates hidden pranks and social experiments with a highly engaged audience.",
    instagram: "https://www.instagram.com/_.redboyyy",
    kick: "yayasillaah",
    flag: "🌍",
    market: "Multi-GEO",
    social: [] as { p: string; c: string }[],
    stats: [
      { label: "Niche", value: "Boxing & Pranks" },
      { label: "Market", value: "Multi-GEO" },
      { label: "Platform", value: "Kick + IG" },
    ],
  },
];

const influencers = [
  {
    name: "Mai Camelo",
    description: "Content creator & streamer focused on online gaming and casinos. Specialises in community building and conversions through live streams and strategy content.",
    instagram: "https://www.instagram.com/ma.camelo",
    kick: "maicamelo",
    flag: "🇧🇷",
    market: "Portuguese",
    isStreamer: true,
    social: [
      { p: "IG", c: "32K" },
      { p: "Kick", c: "Live" },
    ],
    stats: [
      { label: "Niche", value: "Gaming & Casino" },
      { label: "Market", value: "Portuguese GEO" },
      { label: "Platform", value: "Kick + IG" },
    ],
  },
  {
    name: "Lux",
    description: "Travel addict, content creator, and daily streamer. Averaging 600+ real concurrent viewers per stream. Life-changing moments from local streets to global views.",
    instagram: "https://www.instagram.com/lukabojovic23",
    kick: "lux27",
    flag: "🇷🇸",
    market: "European",
    isStreamer: true,
    social: [
      { p: "IG", c: "590K" },
      { p: "TT", c: "325K" },
      { p: "YT", c: "500K" },
    ],
    stats: [
      { label: "Avg Viewers", value: "600+ live" },
      { label: "Giveaways", value: "€350K+ gifted" },
      { label: "Market", value: "European GEO" },
    ],
  },
  {
    name: "Allin",
    description: "Former esports athlete turned full-time influencer. Creates viral funny videos across all social media platforms with a large, highly engaged adult audience.",
    instagram: "https://www.instagram.com/allin.haz",
    kick: "allinaz",
    flag: "🇦🇿",
    market: "Azerbaijani / CIS",
    isStreamer: true,
    social: [
      { p: "IG", c: "149K" },
    ],
    stats: [
      { label: "Niche", value: "Viral & Comedy" },
      { label: "Background", value: "Ex-Esports Pro" },
      { label: "Market", value: "Azerbaijani GEO" },
    ],
  },
  {
    name: "Feraru",
    description: "High-stakes gambler who lost over $3M at casinos — now a prominent influencer with an authentically large adult audience who trusts his experience.",
    instagram: "https://www.instagram.com/feraru17cm",
    kick: "feraru17cm",
    flag: "🇷🇴",
    market: "Romanian",
    isStreamer: true,
    social: [
      { p: "IG", c: "166K" },
      { p: "TT", c: "45K" },
    ],
    stats: [
      { label: "Background", value: "$3M+ gambler" },
      { label: "Audience", value: "Adult / High-value" },
      { label: "Market", value: "Romanian GEO" },
    ],
  },
  {
    name: "Barbie Food",
    description: "Lifestyle and food aesthetics blogger from Odesa. Creates relatable everyday-life content with a large, highly engaged following across TikTok and Instagram.",
    instagram: "https://www.instagram.com/barbie.food",
    kick: null,
    flag: "🇺🇦",
    market: "Eastern European",
    isStreamer: false,
    social: [
      { p: "TT", c: "400K" },
      { p: "IG", c: "65K" },
    ],
    stats: [
      { label: "Niche", value: "Lifestyle & Food" },
      { label: "Engagement", value: "High-rate" },
      { label: "Market", value: "Eastern Europe" },
    ],
  },
  {
    name: "Maddy",
    description: "Professional model from Romania. Active in beauty pageants and follows top fashion trends with a dedicated, style-conscious following.",
    instagram: "https://www.instagram.com/maddy_la_",
    kick: null,
    flag: "🇷🇴",
    market: "Romanian",
    isStreamer: false,
    social: [] as { p: string; c: string }[],
    stats: [
      { label: "Niche", value: "Fashion & Beauty" },
      { label: "Market", value: "Romanian GEO" },
      { label: "Platform", value: "Instagram" },
    ],
  },
  {
    name: "Nadja Milijancevic",
    description: "Serbian athlete & digital creator based in Belgrade. Former 2× Junior World and European kickboxing champion. Athletic discipline meets strong online engagement.",
    instagram: "https://www.instagram.com/milijancevic_nadja_13",
    kick: null,
    flag: "🇷🇸",
    market: "Serbian / Balkan",
    isStreamer: false,
    social: [
      { p: "IG", c: "70K" },
    ],
    stats: [
      { label: "Background", value: "2× World Champ" },
      { label: "Niche", value: "Sports & Fitness" },
      { label: "Market", value: "Balkan GEO" },
    ],
  },
  {
    name: "Alessia Carlino",
    description: "Italian-born digital creator known for expressive style and high engagement rates, delivering eye-catching content that resonates with a young, trend-driven audience.",
    instagram: "https://www.instagram.com/ale.carlino",
    kick: null,
    flag: "🇮🇹",
    market: "Italian",
    isStreamer: false,
    social: [
      { p: "IG", c: "374K" },
      { p: "TT", c: "48K" },
    ],
    stats: [
      { label: "Niche", value: "Style & Lifestyle" },
      { label: "Market", value: "Italian GEO" },
      { label: "Audience", value: "Young & Trend-driven" },
    ],
  },
];

const languages = [
  { name: "English", flag: "🇬🇧", note: "Main host & anchor market" },
  { name: "Italian", flag: "🇮🇹", note: "Localized entertainment" },
  { name: "Spanish", flag: "🇪🇸", note: "Europe & Latin America" },
  { name: "Portuguese", flag: "🇵🇹", note: "Portuguese-speaking communities" },
  { name: "German", flag: "🇩🇪", note: "DACH region" },
  { name: "French", flag: "🇫🇷", note: "French-speaking markets" },
];

const videos = [
  { kick: "juanmacastilloo", youtubeId: "saXdMi-_l3g",  name: "Juanma Castillo", flag: "🇪🇸", market: "Spanish" },
  { kick: "mannyfreshh",     youtubeId: "QYodnEBnB64",  name: "Manny Fresh",     flag: "🇨🇭", market: "English / Italian" },
  { kick: "christianurena",  youtubeId: "P7eW6OQ7ROc",  name: "Christian Urena", flag: "🇪🇸", market: "Spanish" },
  { kick: "yayasillaah",     youtubeId: "Wdizws83Hurs", name: "Yaya Sillaah",    flag: "🌍",  market: "Multi-GEO" },
  { kick: "maicamelo",       youtubeId: "HkQ-HXLrNcU",  name: "Mai Camelo",      flag: "🇧🇷", market: "Portuguese" },
  { kick: "lux27",           youtubeId: "oVJEqC6fxlY",  name: "Lux",             flag: "🇷🇸", market: "European" },
  { kick: "allinaz",         youtubeId: "OzBXIsYXGZo",  name: "Allin",           flag: "🇦🇿",  market: "Azerbaijani" },
  { kick: "feraru17cm",      youtubeId: "J6lf8XCqjBlg", name: "Feraru",          flag: "🇷🇴", market: "Romanian" },
];

function StreamCard({ channel, youtubeId, name, flag, market }: { channel: string; youtubeId: string; name: string; flag: string; market: string }) {
  const [loaded, setLoaded] = useState(false);
  const kickUrl = `https://kick.com/${channel}`;
  const youtubeUrl = `https://www.youtube.com/shorts/${youtubeId}`;
  const embedUrl = `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&loop=1&playlist=${youtubeId}`;

  return (
    <div className="rounded-2xl overflow-hidden border border-white/8 bg-card/60 backdrop-blur-sm card-hover flex flex-col">
      {/* 16:9 video container */}
      <div className="relative bg-black" style={{ aspectRatio: "16/9" }}>
        {!loaded ? (
          <button
            onClick={() => setLoaded(true)}
            className="absolute inset-0 w-full h-full flex flex-col items-center justify-center gap-3 group"
            style={{ background: "linear-gradient(135deg, #0a0e1a 0%, #111827 100%)" }}
          >
            {/* Streamer name + platform badge */}
            <div className="absolute top-3 left-3 flex items-center gap-1.5">
              <span className="text-base">{flag}</span>
              <span className="text-xs font-semibold text-white/70">{name}</span>
              <span
                className="text-[10px] px-1.5 py-0.5 rounded-full font-bold ml-1"
                style={{ background: "rgba(255,0,0,0.15)", color: "#ff4444", border: "1px solid rgba(255,0,0,0.3)" }}
              >
                YouTube
              </span>
            </div>

            {/* Play button */}
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-200 group-hover:scale-110 group-active:scale-95"
              style={{ background: "linear-gradient(135deg, #ff4444, #cc0000)", boxShadow: "0 0 40px rgba(255,68,68,0.4)" }}
            >
              <Play className="w-7 h-7 text-white ml-1" />
            </div>
            <span className="text-xs text-white/40 group-hover:text-white/60 transition-colors">Tap to play</span>
          </button>
        ) : (
          <iframe
            src={embedUrl}
            className="w-full h-full"
            allowFullScreen
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
            title={name}
          />
        )}
      </div>

      <div className="px-4 py-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-base">{flag}</span>
          <div className="min-w-0">
            <div className="font-semibold text-sm text-foreground truncate">{name}</div>
            <div className="text-xs text-muted-foreground">{market}</div>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs px-2.5 py-1.5 rounded-full flex items-center gap-1 hover:opacity-80 transition-opacity font-semibold"
            style={{ background: "rgba(255,68,68,0.12)", border: "1px solid rgba(255,68,68,0.25)", color: "#ff4444" }}
          >
            YouTube <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={kickUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="kick-badge text-xs px-2.5 py-1.5 rounded-full flex items-center gap-1 hover:opacity-80 transition-opacity font-semibold"
          >
            Kick <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}

const NAV_SECTIONS = ["metrics", "about", "coverage", "streams", "streamers", "influencers", "product", "commercial", "impact"];
const ALL_MARKETS = ["All", "Spanish", "English / Italian", "Portuguese", "European", "Azerbaijani / CIS", "Multi-GEO", "Romanian"];

export default function Home() {
  const activeSection = useActiveSection(NAV_SECTIONS);
  const [streamerFilter, setStreamerFilter] = useState("All");
  const [influencerFilter, setInfluencerFilter] = useState("All");
  const [showAllCampaignData, setShowAllCampaignData] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <ScrollProgress />
      <CursorGlow />
      <SectionIndicator />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 backdrop-blur-xl bg-background/75">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo row */}
          <div className="flex items-center gap-2">
            <img src="/1win-logo.png" alt="1win" className="h-10 w-auto object-contain" />
            <span className="gradient-text-gold font-bold text-base mx-1">×</span>
            <img src="/daniel-logo.png" alt="Daniel's Stream House" className="h-20 w-auto object-contain" />
          </div>

          <div className="hidden md:flex items-center gap-7 text-sm">
            {NAV_SECTIONS.map((id) => {
              const label = id.charAt(0).toUpperCase() + id.slice(1);
              const isActive = activeSection === id;
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  className="relative transition-colors"
                  style={{ color: isActive ? "#fff" : "hsl(var(--muted-foreground))" }}
                >
                  {label}
                  {isActive && (
                    <span
                      className="absolute -bottom-[21px] left-0 right-0 h-[2px] rounded-full"
                      style={{ background: "linear-gradient(90deg, #00C6FF, #0072FF)" }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          <a
            href="#contact"
            className="px-5 py-2 rounded-lg text-sm font-semibold text-white border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all"
          >
            Contact
          </a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background glows */}
        <div className="absolute inset-0 pointer-events-none select-none">
          <div className="hero-glow-1 absolute top-1/4 left-1/3 w-[700px] h-[700px] opacity-70" />
          <div className="hero-glow-2 absolute bottom-1/4 right-1/3 w-[500px] h-[500px] opacity-60" />
          <div className="hero-glow-3 absolute top-2/3 left-1/5 w-96 h-96 opacity-50" />
        </div>

        {/* Subtle grid lines */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.025]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />

        {/* Floating particles */}
        <FloatingParticles />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center gap-8">

          {/* Partnership badge */}
          <div className="section-tag">
            Exclusive / Non-Exclusive Streaming Partnership
          </div>

          {/* Logo display */}
          <div className="flex items-center justify-center gap-4 md:gap-10 py-4 w-full">
            <img
              src="/1win-logo.png"
              alt="1win"
              className="object-contain drop-shadow-2xl flex-shrink-0"
              style={{ height: "clamp(60px, 13vw, 128px)", maxWidth: "38%" }}
            />
            <span
              className="font-black gradient-text-gold leading-none select-none flex-shrink-0"
              style={{
                fontSize: "clamp(28px, 6vw, 56px)",
                textShadow: "0 0 40px rgba(234,179,8,0.4)",
              }}
            >
              ×
            </span>
            <img
              src="/daniel-logo.png"
              alt="Daniel's Stream House"
              className="object-contain drop-shadow-2xl flex-shrink-0"
              style={{ height: "clamp(140px, 25vw, 240px)", maxWidth: "50%" }}
            />
          </div>

          {/* Headline */}
          <div>
            <h1 className="text-4xl md:text-6xl font-black leading-tight mb-4">
              <span className="gradient-text">
                <Typewriter text="Daniel's Stream House" speed={48} />
              </span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              A premium multi-language casino content network with 8 contracted streamers across 6 key markets.
            </p>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap items-center justify-center gap-8 py-2">
            {[
              { value: "8", label: "Streamers" },
              { value: "6", label: "Languages" },
              { value: "1,000+", label: "Influencers" },
              { value: "$40K", label: "Avg Deposits / 10 Streams" },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-2xl md:text-3xl font-black gradient-text">{value}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{label}</div>
              </div>
            ))}
          </div>

          {/* Social links */}
          <div className="flex items-center gap-6 text-sm">
            {[
              { label: "Kick", href: "https://kick.com" },
              { label: "Instagram", href: "https://instagram.com" },
              { label: "Discord", href: "https://discord.com" },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
              >
                {label} <ExternalLink className="w-3 h-3" />
              </a>
            ))}
          </div>

          {/* CTA */}
          <a
            href="#about"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mt-2"
          >
            Scroll to explore <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      <div className="divider-line" />

      {/* ── METRICS ── */}
      <section id="metrics" className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-xs font-mono uppercase tracking-widest mb-3 opacity-50">Proof Points</div>
            <div className="section-tag mb-6">Verified Performance</div>
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              Real results. <span className="gradient-text">Real data.</span>
            </h2>
            {/* Period badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono mt-2"
              style={{ background: "rgba(0,198,255,0.06)", border: "1px solid rgba(0,198,255,0.15)", color: "#00C6FF" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-[#00C6FF] animate-pulse inline-block" />
              Feb 22 – Mar 23, 2026 · 92 campaigns tracked · Affiliate platform verified
            </div>
          </div>

          {/* Top KPIs — 4 cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {[
              { value: "€424K", animated: true, target: 424, prefix: "€", suffix: "K", label: "Total Deposits", sub: "30-day period · Feb 22 – Mar 23", color: "#00C6FF" },
              { value: "1,905", animated: true, target: 1905, prefix: "", suffix: "", label: "Total FTDs", sub: "First-time depositors", color: "#53fc18" },
              { value: "31.06%", animated: false, target: 0, prefix: "", suffix: "", label: "Conversion Rate", sub: "Unique visitors → FTD", color: "#a78bfa" },
              { value: "216.9%", animated: false, target: 0, prefix: "", suffix: "", label: "ROI", sub: "Return on investment", color: "#f59e0b" },
            ].map(({ value, animated, target, prefix, suffix, label, sub, color }) => (
              <FadeIn key={label}>
                <TiltCard>
                  <div
                    className="p-6 rounded-2xl text-center card-hover h-full"
                    style={{
                      background: `linear-gradient(135deg, ${color}11 0%, ${color}05 100%)`,
                      border: `1px solid ${color}28`,
                    }}
                  >
                    <div className="text-4xl md:text-5xl font-black mb-2" style={{ color }}>
                      {animated && target !== undefined
                        ? <>{prefix}<AnimatedNumber target={target} />{suffix}</>
                        : value}
                    </div>
                    <div className="font-bold text-sm mb-1">{label}</div>
                    <div className="text-xs text-muted-foreground">{sub}</div>
                  </div>
                </TiltCard>
              </FadeIn>
            ))}
          </div>

          {/* Secondary KPIs — 3 wide cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            {[
              { value: "€292,845", label: "NGR", sub: "Net Gaming Revenue · 30-day period", color: "#f59e0b" },
              { value: "59.51%", label: "3rd Deposit Rate", sub: "385 of 647 2nd-depositors returned", color: "#a78bfa" },
              { value: "€70.21", label: "eCPA", sub: "Effective cost per acquisition · 1,860 qFTDs", color: "#00C6FF" },
            ].map(({ value, label, sub, color }) => (
              <FadeIn key={label}>
                <TiltCard>
                  <div
                    className="p-6 rounded-2xl text-center card-hover h-full"
                    style={{
                      background: `linear-gradient(135deg, ${color}0d 0%, transparent 100%)`,
                      border: `1px solid ${color}1f`,
                    }}
                  >
                    <div className="text-2xl md:text-3xl font-black mb-1" style={{ color }}>{value}</div>
                    <div className="font-semibold text-sm mb-1">{label}</div>
                    <div className="text-xs text-muted-foreground">{sub}</div>
                  </div>
                </TiltCard>
              </FadeIn>
            ))}
          </div>

          {/* Campaign Performance Table */}
          {(() => {
            const CAMPAIGNS = [
              { id: "#50794", uniqs: "4,118", regs: "3,078", cr: "74.7%", ftd: "387", deps: "€54,438", dr2: "49%", dr3: "71%", highlight: true },
              { id: "#50795", uniqs: "577",   regs: "53",    cr: "9.1%",  ftd: "37",  deps: "€47,382", dr2: "—",   dr3: "—",   highlight: false },
              { id: "#50892", uniqs: "5,961", regs: "538",   cr: "28.6%", ftd: "536", deps: "€35,836", dr2: "26%", dr3: "40%", highlight: false },
              { id: "#50797", uniqs: "2,150", regs: "612",   cr: "22.4%", ftd: "107", deps: "€3,160",  dr2: "43%", dr3: "60%", highlight: false },
              { id: "#50796", uniqs: "55",    regs: "35",    cr: "63.6%", ftd: "32",  deps: "€4,449",  dr2: "—",   dr3: "—",   highlight: false },
            ];
            const crColor = (cr: string) => parseFloat(cr) > 50 ? "#53fc18" : parseFloat(cr) > 20 ? "#00C6FF" : "hsl(var(--foreground))";
            return (
              <FadeIn>
                <div className="rounded-2xl" style={{ border: "1px solid rgba(255,255,255,0.07)", overflow: "hidden" }}>

                  {/* Title bar */}
                  <div className="px-5 py-4 flex items-center justify-between flex-wrap gap-2"
                    style={{ background: "linear-gradient(90deg, rgba(0,198,255,0.08), rgba(0,114,255,0.04))", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                      <span className="font-bold text-sm text-white">Top Campaign Breakdown</span>
                      <span className="text-xs text-muted-foreground">Feb 22 – Mar 23, 2026</span>
                    </div>
                    <span className="text-xs px-2.5 py-1 rounded-full font-semibold whitespace-nowrap"
                      style={{ background: "rgba(0,198,255,0.1)", border: "1px solid rgba(0,198,255,0.2)", color: "#00C6FF" }}>
                      ✓ Verified data
                    </span>
                  </div>

                  {/* ── DESKTOP table (md+): all 8 columns ── */}
                  <div className="hidden md:block">
                    <table style={{ width: "100%", borderCollapse: "collapse" }}>
                      <thead>
                        <tr style={{ background: "rgba(255,255,255,0.02)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                          {["Campaign","Visitors","Regs","Conv. Rate","FTDs","Deposits","2DR","3DR"].map(h => (
                            <th key={h} className="text-left text-[10px] font-bold uppercase tracking-widest text-muted-foreground" style={{ padding: "10px 14px", whiteSpace: "nowrap" }}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {/* ── Summary row FIRST ── */}
                        <tr style={{ background: "linear-gradient(90deg,rgba(0,198,255,0.08),rgba(139,92,246,0.05))", borderBottom: "1px solid rgba(0,198,255,0.2)" }}>
                          <td style={{ padding: "14px 14px", whiteSpace: "nowrap" }}>
                            <span className="text-xs font-black uppercase tracking-wider" style={{ color: "#00C6FF" }}>92 Campaigns</span>
                          </td>
                          <td colSpan={4} style={{ padding: "14px 14px" }}>
                            <span className="text-xs text-muted-foreground">All campaigns · Feb 22 – Mar 23, 2026</span>
                          </td>
                          <td style={{ padding: "14px 14px", whiteSpace: "nowrap" }}>
                            <span className="font-black text-lg gradient-text">€423,843</span>
                          </td>
                          <td colSpan={2} style={{ padding: "14px 14px" }} />
                        </tr>
                        {/* ── Breakdown rows ── */}
                        {CAMPAIGNS.map((row, i) => (
                          <tr key={row.id}
                            style={{ borderBottom: i < CAMPAIGNS.length-1 ? "1px solid rgba(255,255,255,0.04)" : "none", background: row.highlight ? "linear-gradient(90deg,rgba(0,198,255,0.04),transparent)" : undefined, transition: "background 0.15s" }}
                            onMouseEnter={e => { if (!row.highlight) (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)"; }}
                            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = row.highlight ? "linear-gradient(90deg,rgba(0,198,255,0.04),transparent)" : ""; }}>
                            <td style={{ padding: "13px 14px", whiteSpace: "nowrap" }}>
                              <span className="font-mono font-bold text-xs" style={{ color: row.highlight ? "#00C6FF" : "hsl(var(--muted-foreground))" }}>{row.id}</span>
                              {row.highlight && <span className="ml-1.5 text-[9px] px-1.5 py-0.5 rounded-full font-bold align-middle" style={{ background: "rgba(0,198,255,0.18)", color: "#00C6FF" }}>BEST</span>}
                            </td>
                            <td className="text-sm" style={{ padding: "13px 14px" }}>{row.uniqs}</td>
                            <td className="text-sm" style={{ padding: "13px 14px" }}>{row.regs}</td>
                            <td style={{ padding: "13px 14px" }}><span className="font-bold text-sm" style={{ color: crColor(row.cr) }}>{row.cr}</span></td>
                            <td className="text-sm" style={{ padding: "13px 14px" }}>{row.ftd}</td>
                            <td style={{ padding: "13px 14px" }}><span className="font-bold text-sm gradient-text">{row.deps}</span></td>
                            <td className="text-xs text-muted-foreground" style={{ padding: "13px 14px" }}>{row.dr2}</td>
                            <td className="text-xs text-muted-foreground" style={{ padding: "13px 14px" }}>{row.dr3}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* ── MOBILE view (< md) ── */}
                  <div className="md:hidden">

                    {/* Compact table — summary row first, breakdown below */}
                    <table style={{ width: "100%", borderCollapse: "collapse" }}>
                      <thead>
                        <tr style={{ background: "rgba(255,255,255,0.02)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                          <th className="text-left text-[10px] font-bold uppercase tracking-widest text-muted-foreground" style={{ padding: "9px 12px" }}>Campaign</th>
                          <th className="text-left text-[10px] font-bold uppercase tracking-widest text-muted-foreground" style={{ padding: "9px 8px" }}>CR</th>
                          <th className="text-left text-[10px] font-bold uppercase tracking-widest text-muted-foreground" style={{ padding: "9px 8px" }}>FTDs</th>
                          <th className="text-left text-[10px] font-bold uppercase tracking-widest text-muted-foreground" style={{ padding: "9px 8px" }}>Deposits</th>
                        </tr>
                      </thead>
                      <tbody>
                        {/* ── Summary row FIRST ── */}
                        <tr style={{ background: "linear-gradient(90deg,rgba(0,198,255,0.08),rgba(139,92,246,0.05))", borderBottom: "1px solid rgba(0,198,255,0.2)" }}>
                          <td style={{ padding: "12px 12px", whiteSpace: "nowrap" }}>
                            <span className="text-xs font-black uppercase tracking-wider" style={{ color: "#00C6FF" }}>92 Total</span>
                          </td>
                          <td style={{ padding: "12px 8px" }}>
                            <span className="text-xs text-muted-foreground">—</span>
                          </td>
                          <td style={{ padding: "12px 8px" }}>
                            <span className="text-xs text-muted-foreground">—</span>
                          </td>
                          <td style={{ padding: "12px 8px", whiteSpace: "nowrap" }}>
                            <span className="font-black text-base gradient-text">€423,843</span>
                          </td>
                        </tr>
                        {/* ── Breakdown rows ── */}
                        {CAMPAIGNS.map((row, i) => (
                          <tr key={row.id}
                            style={{ borderBottom: i < CAMPAIGNS.length-1 ? "1px solid rgba(255,255,255,0.04)" : "none", background: row.highlight ? "linear-gradient(90deg,rgba(0,198,255,0.04),transparent)" : undefined }}>
                            <td style={{ padding: "12px 12px", whiteSpace: "nowrap" }}>
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="font-mono font-bold text-xs" style={{ color: row.highlight ? "#00C6FF" : "hsl(var(--muted-foreground))" }}>{row.id}</span>
                                {row.highlight && <span className="text-[9px] px-1.5 py-0.5 rounded-full font-bold" style={{ background: "rgba(0,198,255,0.18)", color: "#00C6FF" }}>BEST</span>}
                              </div>
                            </td>
                            <td style={{ padding: "12px 8px", whiteSpace: "nowrap" }}>
                              <span className="font-bold text-sm" style={{ color: crColor(row.cr) }}>{row.cr}</span>
                            </td>
                            <td className="text-sm" style={{ padding: "12px 8px", whiteSpace: "nowrap" }}>{row.ftd}</td>
                            <td style={{ padding: "12px 8px", whiteSpace: "nowrap" }}>
                              <span className="font-bold text-sm gradient-text">{row.deps}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    {/* Toggle button */}
                    <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.01)" }}>
                      <button
                        onClick={() => setShowAllCampaignData(v => !v)}
                        className="w-full py-3 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                        style={{ color: "#00C6FF" }}
                      >
                        {showAllCampaignData ? "Hide extra data ↑" : "Show all data (Visitors, Regs, 2DR, 3DR) ↓"}
                      </button>
                    </div>

                    {/* Expanded cards — shown when button is toggled */}
                    {showAllCampaignData && (
                      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                        {CAMPAIGNS.map((row, i) => (
                          <div key={row.id}
                            style={{ padding: "14px 14px", borderBottom: i < CAMPAIGNS.length-1 ? "1px solid rgba(255,255,255,0.04)" : "none", background: row.highlight ? "linear-gradient(90deg,rgba(0,198,255,0.04),transparent)" : undefined }}>
                            {/* Card header */}
                            <div className="flex items-center gap-2 mb-3">
                              <span className="font-mono font-bold text-sm" style={{ color: row.highlight ? "#00C6FF" : "hsl(var(--foreground))" }}>{row.id}</span>
                              {row.highlight && <span className="text-[9px] px-1.5 py-0.5 rounded-full font-bold" style={{ background: "rgba(0,198,255,0.18)", color: "#00C6FF" }}>BEST</span>}
                            </div>
                            {/* 2-column grid of all stats */}
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 16px" }}>
                              {[
                                { label: "Unique Visitors", value: row.uniqs, color: undefined },
                                { label: "Registrations",   value: row.regs,  color: undefined },
                                { label: "Conv. Rate",      value: row.cr,    color: crColor(row.cr) },
                                { label: "FTDs",            value: row.ftd,   color: undefined },
                                { label: "Total Deposits",  value: row.deps,  gradient: true },
                                { label: "2-Day Retention", value: row.dr2,   color: undefined },
                                { label: "3-Day Retention", value: row.dr3,   color: undefined },
                              ].map(stat => (
                                <div key={stat.label}>
                                  <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-0.5">{stat.label}</div>
                                  {stat.gradient
                                    ? <span className="font-bold text-sm gradient-text">{stat.value}</span>
                                    : <span className="font-bold text-sm" style={{ color: stat.color ?? "hsl(var(--foreground))" }}>{stat.value}</span>
                                  }
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                </div>
              </FadeIn>
            );
          })()}
        </div>
      </section>

      <div className="divider-line" />

            <div className="divider-line" />

      {/* ── MARKET GAP ── */}
      <section className="py-28 px-6" style={{ background: "linear-gradient(180deg, transparent 0%, rgba(255,68,68,0.02) 50%, transparent 100%)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-xs font-mono uppercase tracking-widest mb-3 opacity-50">Chapter 1 · Market Gap</div>
            <div className="section-tag mb-6">The Problem</div>
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              Most streamers deliver views,<br /><span style={{ color: "#ff6666" }}>not players.</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              The casino streaming market still lacks the fundamentals needed for reliable, scalable growth.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
            {[
              { title: "No multi-GEO coverage", desc: "Most operators rely on single-language streamers with limited geographic reach." },
              { title: "No structured content", desc: "Unplanned streams with no defined flow, format, or audience retention mechanics." },
              { title: "No event-driven engagement", desc: "No recurring events to create anticipation and habitual repeat-viewing behaviour." },
              { title: "No acquisition system", desc: "Views are delivered but not converted into measurable depositing player activity." },
            ].map((item) => (
              <FadeIn key={item.title}>
                <div className="p-6 rounded-2xl h-full" style={{ background: "rgba(255,68,68,0.04)", border: "1px solid rgba(255,68,68,0.12)" }}>
                  <div className="w-6 h-6 rounded-full mb-4 flex items-center justify-center text-xs font-black" style={{ background: "rgba(255,68,68,0.15)", color: "#ff6666" }}>✕</div>
                  <h3 className="font-bold text-sm mb-2">{item.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <div className="text-center mb-10">
            <div className="text-xs font-mono uppercase tracking-widest mb-3 opacity-50">Answer</div>
            <h3 className="text-2xl md:text-3xl font-black mb-2">Daniel's Stream House is the solution.</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: "🌍", color: "#00C6FF", title: "Multi-language coverage", desc: "Localised reach across key markets through native-language hosts." },
              { icon: "📅", color: "#53fc18", title: "Event-driven streams", desc: "Recurring formats designed to create anticipation and repeat viewing." },
              { icon: "🤝", color: "#a78bfa", title: "Influencer integrations", desc: "Guest creators bring fresh audiences and social credibility." },
              { icon: "🎯", color: "#f59e0b", title: "Acquisition focus", desc: "Content built to convert attention into measurable player activity." },
            ].map((item) => (
              <FadeIn key={item.title}>
                <div className="p-6 rounded-2xl h-full" style={{ background: `${item.color}09`, border: `1px solid ${item.color}22` }}>
                  <div className="text-2xl mb-3">{item.icon}</div>
                  <h3 className="font-bold text-sm mb-2" style={{ color: item.color }}>{item.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <div className="divider-line" />

      {/* ── ABOUT ── */}
      <section id="about" className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest mb-3 opacity-50">Chapter 2 · Footprint</div>
              <div className="section-tag mb-6">Overview</div>
              <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
                One studio. Six languages.<br />
                <span className="gradient-text">Global reach.</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Daniel's Stream House operates as a unified multi-language casino content network — a single channel running contracted talent across the major European and international markets that matter most.
              </p>
              <div className="space-y-3">
                {[
                  "8 in-house contracted streamers",
                  "Consistent multi-GEO coverage",
                  "Structured, event-driven content formats",
                  "1,000+ influencer guest network",
                  "2,500+ owned Discord community",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  icon: Globe,
                  title: "Multi-Language",
                  desc: "Localized reach through native-language hosts across 6 GEOs",
                  color: "rgba(0,198,255,0.1)",
                  border: "rgba(0,198,255,0.2)",
                },
                {
                  icon: Video,
                  title: "Live Streaming",
                  desc: "Event-driven formats that create anticipation and repeat viewing",
                  color: "rgba(83,252,24,0.06)",
                  border: "rgba(83,252,24,0.15)",
                },
                {
                  icon: Users,
                  title: "Influencer Network",
                  desc: "Guest creators bring fresh audiences and social credibility",
                  color: "rgba(139,92,246,0.08)",
                  border: "rgba(139,92,246,0.2)",
                },
                {
                  icon: Globe,
                  title: "Owned Community",
                  desc: "2,500+ member Discord for retention and activation",
                  color: "rgba(234,179,8,0.06)",
                  border: "rgba(234,179,8,0.15)",
                },
              ].map(({ icon: Icon, title, desc, color, border }) => (
                <div
                  key={title}
                  className="p-5 rounded-2xl card-hover"
                  style={{ background: color, border: `1px solid ${border}` }}
                >
                  <Icon className="w-5 h-5 text-muted-foreground mb-3" />
                  <h3 className="font-bold text-sm mb-2">{title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="divider-line" />

      {/* ── COVERAGE ── */}
      <section id="coverage" className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-xs font-mono uppercase tracking-widest mb-3 opacity-50">Chapter 2 · Footprint</div>
            <div className="section-tag mb-6">Language Coverage</div>
            <h2 className="text-4xl md:text-5xl font-black">
              6 Languages. <span className="gradient-text">One Engine.</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {languages.map((lang) => (
              <div
                key={lang.name}
                className="p-6 rounded-2xl bg-card/60 border border-white/6 card-hover text-center"
              >
                <div className="text-4xl mb-3">{lang.flag}</div>
                <h3 className="font-bold text-base mb-1">{lang.name}</h3>
                <p className="text-xs text-muted-foreground">{lang.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STREAMS (middle of page) ── */}
      <section id="streams" className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-xs font-mono uppercase tracking-widest mb-3 opacity-50">Amplification</div>
            <div className="section-tag mb-6">Content Highlights</div>
            <h2 className="text-4xl md:text-5xl font-black">
              Watch the <span className="gradient-text">Highlights</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              YouTube Shorts from all 8 contracted streamers. Tap any card to play.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {videos.map((v) => (
              <StreamCard key={v.kick} channel={v.kick} youtubeId={v.youtubeId} name={v.name} flag={v.flag} market={v.market} />
            ))}
          </div>
        </div>
      </section>

      <div className="divider-line" />

      {/* ── FOUNDER ── */}
      <section id="founder" className="py-28 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="section-tag mb-6">Founder</div>
            <h2 className="text-4xl md:text-5xl font-black">
              Behind the <span className="gradient-text">project</span>
            </h2>
          </div>
          <div
            className="p-8 md:p-12 rounded-3xl card-hover"
            style={{
              background: "linear-gradient(135deg, rgba(0,198,255,0.06) 0%, rgba(139,92,246,0.04) 100%)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 text-2xl font-black"
                style={{ background: "rgba(0,198,255,0.1)", border: "1px solid rgba(0,198,255,0.2)", color: "#00C6FF" }}
              >
                D
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-black mb-1">Daniel-Levan Lev</h3>
                <p className="text-sm text-muted-foreground mb-6">Founder, Daniel's House · Just Rick Studio LTD</p>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  12 years of experience in the gaming industry — 10 years on the product side (platform development, UX, player behaviour) and 2+ years in marketing focused on acquisition, influencer strategy, and growth systems.
                </p>
                <blockquote className="pl-4 border-l-2 text-muted-foreground text-sm italic leading-relaxed" style={{ borderColor: "rgba(0,198,255,0.3)" }}>
                  "Influencer marketing is shifting toward live formats, where authenticity and real-time interaction drive trust. As AI dominates pre-recorded content, live engagement will become the most valuable form of influence."
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="divider-line" />

      {/* ── STREAMERS ── */}
      <section id="streamers" className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <div className="text-xs font-mono uppercase tracking-widest mb-3 opacity-50">The Talent</div>
            <div className="section-tag mb-6">The Team</div>
            <h2 className="text-4xl md:text-5xl font-black mb-8">
              Meet the <span className="gradient-text">Streamers</span>
            </h2>
            <FilterPills
              options={["All", "Spanish", "English / Italian", "Multi-GEO"]}
              active={streamerFilter}
              onChange={setStreamerFilter}
            />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {streamers
              .filter((s) => streamerFilter === "All" || s.market === streamerFilter)
              .map((s, i) => (
                <FadeIn key={s.name} delay={i * 80}>
                  <TiltCard>
                    <div className="p-6 rounded-2xl bg-card/60 border border-white/6 card-hover">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-white/4 border border-white/8 flex items-center justify-center flex-shrink-0 text-xl">
                          {s.flag}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-bold text-base">{s.name}</h3>
                            <span className="text-xs text-muted-foreground">· Age {s.age}</span>
                          </div>
                          <span className="blue-badge text-xs px-2 py-0.5 rounded-full inline-block mb-3">{s.market}</span>
                          <p className="text-sm text-muted-foreground leading-relaxed mb-4">{s.description}</p>
                          <div className="grid grid-cols-3 gap-2 mb-3">
                            {s.stats.map((st) => (
                              <div key={st.label} className="rounded-lg p-2 text-center" style={{ background: "rgba(0,198,255,0.06)", border: "1px solid rgba(0,198,255,0.1)" }}>
                                <div className="text-xs font-bold gradient-text leading-tight">{st.value}</div>
                                <div className="text-[10px] text-muted-foreground mt-0.5">{st.label}</div>
                              </div>
                            ))}
                          </div>
                          {s.social && s.social.length > 0 && (
                            <div className="flex items-center gap-2 mb-3 flex-wrap">
                              {s.social.map((so) => (
                                <div key={so.p} className="flex items-center gap-1 px-2 py-0.5 rounded-full" style={{ background: "rgba(255,255,255,0.05)", border: `1px solid ${SOCIAL_COLORS[so.p]}40` }}>
                                  <span className="text-[10px] font-bold" style={{ color: SOCIAL_COLORS[so.p] }}>{so.p}</span>
                                  <span className="text-[10px] font-semibold text-white">{so.c}</span>
                                </div>
                              ))}
                            </div>
                          )}
                          <div className="flex items-center gap-4">
                            <a href={s.instagram} target="_blank" rel="noopener noreferrer"
                              className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
                              Instagram <ExternalLink className="w-3 h-3" />
                            </a>
                            <a href={`https://kick.com/${s.kick}`} target="_blank" rel="noopener noreferrer"
                              className="kick-badge text-xs px-2.5 py-1 rounded-full flex items-center gap-1 hover:opacity-80 transition-opacity">
                              Kick <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </FadeIn>
              ))}
          </div>
        </div>
      </section>

      <div className="divider-line" />

      {/* ── INFLUENCERS ── */}
      <section id="influencers" className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <div className="text-xs font-mono uppercase tracking-widest mb-3 opacity-50">The Talent</div>
            <div className="section-tag mb-6">Network</div>
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              1,000+ <span className="gradient-text">Influencers</span>
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              A curated network of content creators available for guest appearances and activations. A selection below.
            </p>
            <FilterPills
              options={ALL_MARKETS}
              active={influencerFilter}
              onChange={setInfluencerFilter}
            />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {influencers
              .filter((inf) => influencerFilter === "All" || inf.market === influencerFilter)
              .map((inf, i) => (
                <FadeIn key={inf.name} delay={i * 60}>
                  <TiltCard>
                    <div className="p-5 rounded-2xl bg-card/60 border border-white/6 card-hover flex flex-col h-full">
                      <div className="flex items-start justify-between mb-3">
                        <span className="text-2xl">{inf.flag}</span>
                        {inf.isStreamer && (
                          <span className="kick-badge text-[10px] px-2 py-0.5 rounded-full">Streamer</span>
                        )}
                      </div>
                      <h3 className="font-bold text-sm mb-0.5">{inf.name}</h3>
                      <div className="text-xs text-muted-foreground mb-3">{inf.market}</div>
                      <p className="text-xs text-muted-foreground leading-relaxed flex-1 mb-3">{inf.description}</p>
                      {inf.social && inf.social.length > 0 && (
                        <div className="flex items-center gap-1.5 mb-3 flex-wrap">
                          {inf.social.map((so) => (
                            <div key={so.p} className="flex items-center gap-1 px-2 py-0.5 rounded-full" style={{ background: "rgba(255,255,255,0.05)", border: `1px solid ${SOCIAL_COLORS[so.p]}40` }}>
                              <span className="text-[10px] font-bold" style={{ color: SOCIAL_COLORS[so.p] }}>{so.p}</span>
                              <span className="text-[10px] font-semibold text-white">{so.c}</span>
                            </div>
                          ))}
                        </div>
                      )}
                      <div className="grid grid-cols-3 gap-1.5 mb-3">
                        {inf.stats.map((st) => (
                          <div key={st.label} className="rounded-md p-1.5 text-center" style={{ background: "rgba(0,198,255,0.06)", border: "1px solid rgba(0,198,255,0.1)" }}>
                            <div className="text-[10px] font-bold gradient-text leading-tight">{st.value}</div>
                            <div className="text-[9px] text-muted-foreground mt-0.5">{st.label}</div>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center gap-3 mt-2">
                        <a href={inf.instagram} target="_blank" rel="noopener noreferrer"
                          className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
                          Instagram <ExternalLink className="w-3 h-3" />
                        </a>
                        {inf.kick && (
                          <a href={`https://kick.com/${inf.kick}`} target="_blank" rel="noopener noreferrer"
                            className="kick-badge text-xs px-2 py-0.5 rounded-full flex items-center gap-1 hover:opacity-80 transition-opacity">
                            Kick <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </TiltCard>
                </FadeIn>
              ))}
          </div>
        </div>
      </section>

      <div className="divider-line" />

      {/* ── CORE PRODUCT ── */}
      <section id="product" className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-xs font-mono uppercase tracking-widest mb-3 opacity-50">Chapter 3 · Core Product</div>
            <div className="section-tag mb-6">Stream Architecture</div>
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              Every stream follows a <span className="gradient-text">proven format.</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              6 structured segments per stream — designed to maximise entertainment, trust, retention, and brand presence.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {[
              { num: 1, color: "#00C6FF",  title: "Intro Segment",       desc: "10-minute opening with brand introduction and audience warm-up. Sets the tone, context, and 1WIN presence from the very start." },
              { num: 2, color: "#53fc18",  title: "Subscriber Guest",     desc: "A selected subscriber joins live, plays with a real balance, and keeps their winnings — creating authentic player stories on stream." },
              { num: 3, color: "#a78bfa",  title: "Influencer Guest",     desc: "An external creator joins and brings their own audience into the stream. Incremental reach and added social credibility." },
              { num: 4, color: "#f59e0b",  title: "Gambling Race",        desc: "20–30 minutes of high-energy competitive play with viral moments designed to be clipped and shared across social platforms." },
              { num: 5, color: "#ff4444",  title: "Giveaway System",      desc: "Minimum 20 giveaways per stream at $20–$100 each. Drives participation, chat activity, and creates conversion opportunities." },
              { num: 6, color: "#00C6FF",  title: "Brand Integration",    desc: "Recurring 1WIN mentions approximately every 10 minutes throughout the full stream. Consistent, non-intrusive brand presence." },
            ].map((seg) => (
              <FadeIn key={seg.num}>
                <TiltCard>
                  <div className="p-6 rounded-2xl h-full" style={{ background: `${seg.color}08`, border: `1px solid ${seg.color}20` }}>
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-black flex-shrink-0"
                        style={{ background: `${seg.color}18`, color: seg.color }}
                      >
                        {seg.num}
                      </div>
                      <h3 className="font-bold text-sm" style={{ color: seg.color }}>{seg.title}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{seg.desc}</p>
                  </div>
                </TiltCard>
              </FadeIn>
            ))}
          </div>

          {/* Entertainment Layer */}
          <div className="rounded-3xl p-8" style={{ background: "linear-gradient(135deg, rgba(245,158,11,0.06) 0%, rgba(139,92,246,0.04) 100%)", border: "1px solid rgba(245,158,11,0.15)" }}>
            <div className="text-center mb-8">
              <div className="text-xs font-mono uppercase tracking-widest mb-2 opacity-50">Entertainment Layer</div>
              <h3 className="text-xl font-black">Gambling Events</h3>
              <p className="text-sm text-muted-foreground mt-2 max-w-lg mx-auto">Daniel's Stream House turns ordinary streams into competitive entertainment. Event formats create urgency, memorable sessions, and moments that spread across chat and social platforms.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: "🏆", title: "Bonus Unit Races",      desc: "Competitive bonus rounds that keep viewers watching to the very end" },
                { icon: "⚖️", title: "Balance Competitions", desc: "Live balance battles between streamers or subscriber guests" },
                { icon: "💥", title: "High-Stake Battles",   desc: "Dramatic high-wager moments designed for social sharing" },
                { icon: "👥", title: "Influencer Matchups",  desc: "Cross-creator challenges that merge audiences and drive registrations" },
              ].map((event) => (
                <div key={event.title} className="text-center p-4 rounded-2xl" style={{ background: "rgba(245,158,11,0.05)", border: "1px solid rgba(245,158,11,0.1)" }}>
                  <div className="text-3xl mb-2">{event.icon}</div>
                  <div className="font-bold text-sm mb-1">{event.title}</div>
                  <div className="text-xs text-muted-foreground">{event.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Traffic Sources */}
          <div className="mt-12">
            <div className="text-center mb-10">
              <div className="text-xs font-mono uppercase tracking-widest mb-3 opacity-50">Chapter 4 · Acquisition</div>
              <div className="section-tag mb-6 mx-auto w-fit">Traffic Sources</div>
              <h3 className="text-2xl md:text-3xl font-black mb-3">
                Audience growth across <span className="gradient-text">4 channels.</span>
              </h3>
              <p className="text-muted-foreground max-w-xl mx-auto text-sm">
                Audience growth doesn't rely on one platform. The model combines owned, earned, and partner-driven traffic to improve resilience and scalability.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { icon: "🎮", color: "#53fc18",  title: "Kick Platform",          sub: "Owned",          desc: "Native live discovery and subscriber growth. Our primary live distribution channel with direct community features and monetisation." },
                { icon: "💬", color: "#5865F2",  title: "Discord Community",      sub: "Owned",          desc: "2,500+ member community for direct retention, activation, and event promotion. An engaged owned audience that drives repeat viewing." },
                { icon: "🤝", color: "#a78bfa",  title: "Influencer Audiences",   sub: "Earned",         desc: "Incremental reach through guest appearances and collaborations. Each influencer guest brings their existing audience into the stream." },
                { icon: "🎬", color: "#ff4444",  title: "Clip Distribution",       sub: "Partner-driven", desc: "100+ clips per month across TikTok, YouTube Shorts, and X. Continuous top-of-funnel awareness and organic discovery beyond live sessions." },
              ].map((source) => (
                <FadeIn key={source.title}>
                  <div className="p-6 rounded-2xl h-full flex gap-5" style={{ background: `${source.color}06`, border: `1px solid ${source.color}18` }}>
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-2xl" style={{ background: `${source.color}15` }}>
                      {source.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-base">{source.title}</h3>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: `${source.color}15`, color: source.color }}>{source.sub}</span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{source.desc}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="divider-line" />

      {/* ── COMMERCIAL ── */}
      <section id="commercial" className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-xs font-mono uppercase tracking-widest mb-3 opacity-50">Commercials</div>
            <div className="section-tag mb-6">Partnership Offer</div>
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              Commercial <span className="gradient-text">Packages</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Two structured integration tiers — choose the level of 1win brand presence that fits your acquisition goals.
            </p>
          </div>

          {/* Package cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-14">
            {/* Package 1 */}
            <FadeIn delay={0}>
              <div className="rounded-3xl p-8 h-full flex flex-col" style={{ background: "linear-gradient(135deg, rgba(0,198,255,0.07) 0%, rgba(0,114,255,0.04) 100%)", border: "1px solid rgba(0,198,255,0.2)" }}>
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: "#00C6FF" }}>Package #1</div>
                    <h3 className="text-2xl font-black">Standard Campaign</h3>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-black gradient-text">$50K</div>
                    <div className="text-xs text-muted-foreground">per month</div>
                  </div>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {[
                    "20 streams per month",
                    "Minimum 60 minutes per stream",
                    "Minimum 40 clips produced",
                    "Clips distributed across 20+ influencer accounts",
                    "1win visible in top-left corner + bottom section overlay",
                    "Consistent on-screen presence throughout each stream",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="mt-0.5 w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold" style={{ background: "rgba(0,198,255,0.15)", color: "#00C6FF" }}>✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="rounded-2xl p-4" style={{ background: "rgba(0,198,255,0.06)", border: "1px solid rgba(0,198,255,0.12)" }}>
                  <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "#00C6FF" }}>Estimated Outcome</div>
                  <div className="text-2xl font-black mb-1">200–350</div>
                  <div className="text-xs text-muted-foreground">high-quality depositing players per month</div>
                </div>
              </div>
            </FadeIn>

            {/* Package 2 */}
            <FadeIn delay={100}>
              <div className="rounded-3xl p-8 h-full flex flex-col relative overflow-hidden" style={{ background: "linear-gradient(135deg, rgba(245,158,11,0.1) 0%, rgba(139,92,246,0.06) 100%)", border: "1px solid rgba(245,158,11,0.3)" }}>
                <div className="absolute top-4 right-4">
                  <span className="text-xs font-bold px-3 py-1 rounded-full" style={{ background: "rgba(245,158,11,0.2)", color: "#f59e0b", border: "1px solid rgba(245,158,11,0.3)" }}>EXCLUSIVE</span>
                </div>
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: "#f59e0b" }}>Package #2</div>
                    <h3 className="text-2xl font-black">Full Brand Integration</h3>
                  </div>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {[
                    "Brand integrated across all streams",
                    "Present in all visual elements and overlays",
                    "Full channel-level presentation of 1win",
                    "No competitor presence — exclusive visibility",
                    "Continuous media exposure across every session",
                    "Sustained audience engagement at scale",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="mt-0.5 w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold" style={{ background: "rgba(245,158,11,0.15)", color: "#f59e0b" }}>✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="rounded-2xl p-4" style={{ background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.15)" }}>
                  <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "#f59e0b" }}>Estimated Outcome</div>
                  <div className="text-2xl font-black mb-1" style={{ color: "#f59e0b" }}>~1,500</div>
                  <div className="text-xs text-muted-foreground">new depositing players + significant market visibility growth</div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Payment Terms + Operating Cadence row */}
          <div className="grid md:grid-cols-3 gap-4 mb-12">
            <FadeIn delay={0}>
              <div className="rounded-2xl p-6" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <div className="text-2xl mb-3">💳</div>
                <h4 className="font-bold mb-3">Payment Terms</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2"><span style={{ color: "#00C6FF" }}>→</span> 50% upfront at contract signing</li>
                  <li className="flex items-center gap-2"><span style={{ color: "#00C6FF" }}>→</span> 50% mid-month payment</li>
                  <li className="flex items-center gap-2"><span style={{ color: "#00C6FF" }}>→</span> Recurring monthly billing</li>
                </ul>
              </div>
            </FadeIn>
            <FadeIn delay={80}>
              <div className="rounded-2xl p-6" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <div className="text-2xl mb-3">📅</div>
                <h4 className="font-bold mb-3">Operating Cadence</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2"><span style={{ color: "#00C6FF" }}>→</span> 25 streams per month</li>
                  <li className="flex items-center gap-2"><span style={{ color: "#00C6FF" }}>→</span> 90-minute live sessions</li>
                  <li className="flex items-center gap-2"><span style={{ color: "#00C6FF" }}>→</span> Continuous multi-language rotation</li>
                </ul>
              </div>
            </FadeIn>
            <FadeIn delay={160}>
              <div className="rounded-2xl p-6" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <div className="text-2xl mb-3">🎬</div>
                <h4 className="font-bold mb-3">Content Engine</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2"><span style={{ color: "#00C6FF" }}>→</span> 100+ clips produced monthly</li>
                  <li className="flex items-center gap-2"><span style={{ color: "#00C6FF" }}>→</span> Distributed on TikTok, YouTube Shorts & X</li>
                  <li className="flex items-center gap-2"><span style={{ color: "#00C6FF" }}>→</span> Wins, reactions, races, giveaways</li>
                </ul>
              </div>
            </FadeIn>
          </div>

          {/* Value delivered row */}
          <div className="rounded-3xl p-8" style={{ background: "linear-gradient(135deg, rgba(0,198,255,0.05) 0%, rgba(139,92,246,0.03) 100%)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <h4 className="font-bold text-lg mb-6 text-center">What You Get With Every Package</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { icon: "🌍", title: "Multi-language exposure", desc: "One partnership, 6 language markets" },
                { icon: "📡", title: "25 structured streams", desc: "Predictable monthly live delivery" },
                { icon: "🎞️", title: "100+ short clips", desc: "Persistent short-form distribution" },
                { icon: "🤝", title: "Influencer collaborations", desc: "Audience expansion via guest integrations" },
                { icon: "🎁", title: "Community engagement", desc: "Giveaways, chat activity, recurring interaction" },
                { icon: "🎯", title: "Player acquisition system", desc: "Entertainment designed to convert" },
              ].map((v) => (
                <div key={v.title} className="flex items-start gap-3">
                  <span className="text-xl flex-shrink-0">{v.icon}</span>
                  <div>
                    <div className="text-sm font-bold mb-0.5">{v.title}</div>
                    <div className="text-xs text-muted-foreground">{v.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="divider-line" />

      {/* ── IMPACT ── */}
      <section id="impact" className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Expected Outcome */}
          <div className="text-center mb-16">
            <div className="text-xs font-mono uppercase tracking-widest mb-3 opacity-50">Impact</div>
            <div className="section-tag mb-6">Expected Outcome</div>
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              What 1win <span className="gradient-text">actually gets.</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            {[
              { icon: "⚡", color: "#f59e0b", title: "Hype",       desc: "Attention-grabbing live moments and event energy that generate clips, social sharing, and viral momentum around every session." },
              { icon: "👁️", color: "#00C6FF", title: "Visibility",  desc: "Repeated brand exposure across live streams and short-form channels week after week — no dead periods, no gaps in coverage." },
              { icon: "💬", color: "#a78bfa", title: "Engagement",  desc: "Interactive formats that keep audiences active — giveaways, races, subscriber participation, and influencer matchups every session." },
            ].map((item) => (
              <FadeIn key={item.title}>
                <div className="p-6 rounded-2xl h-full text-center" style={{ background: `${item.color}08`, border: `1px solid ${item.color}20` }}>
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="font-bold text-lg mb-3" style={{ color: item.color }}>{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-4 mb-20">
            {[
              { icon: "💰", color: "#53fc18", title: "FTDs",            desc: "First-time deposit generation through conversion-focused content. Every stream segment is designed to move viewers toward registration and deposit." },
              { icon: "🔄", color: "#00C6FF", title: "Repeat Activity", desc: "Ongoing player return driven by community and cadence. Discord events, regular sessions, and subscriber guest formats create habitual return visits." },
            ].map((item) => (
              <FadeIn key={item.title}>
                <div className="p-6 rounded-2xl h-full" style={{ background: `${item.color}08`, border: `1px solid ${item.color}20` }}>
                  <div className="flex items-start gap-4">
                    <div className="text-3xl">{item.icon}</div>
                    <div>
                      <h3 className="font-bold text-base mb-2" style={{ color: item.color }}>{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Differentiation */}
          <div className="text-center mb-10">
            <div className="text-xs font-mono uppercase tracking-widest mb-3 opacity-50">Differentiation</div>
            <div className="section-tag mb-6 mx-auto w-fit">Why This Is Different</div>
            <h3 className="text-2xl md:text-3xl font-black mb-3">
              Not a media buy. A <span className="gradient-text">system.</span>
            </h3>
          </div>
          <div className="grid md:grid-cols-3 gap-4 mb-16">
            {[
              { not: "A single streamer",           but: "A full-scale content + acquisition system with 8 contracted streamers across 6 GEOs" },
              { not: "A one-time campaign",          but: "Built with recurring formats, multi-language reach, event mechanics, and social distribution" },
              { not: "A short burst of visibility", but: "Sustained, measurable brand presence with commercial intent and player acquisition at its core" },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 80}>
                <div className="p-6 rounded-2xl h-full" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)" }}>
                  <div className="mb-4 pb-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                    <div className="text-xs text-muted-foreground mb-1">Not this:</div>
                    <div className="text-sm font-semibold line-through opacity-40">{item.not}</div>
                  </div>
                  <div>
                    <div className="text-xs mb-1" style={{ color: "#00C6FF" }}>But this:</div>
                    <div className="text-sm font-bold gradient-text">{item.but}</div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Brand Positioning */}
          <div className="rounded-3xl p-10 text-center" style={{ background: "linear-gradient(135deg, rgba(0,198,255,0.06) 0%, rgba(139,92,246,0.04) 100%)", border: "1px solid rgba(0,198,255,0.15)" }}>
            <div className="text-xs font-mono uppercase tracking-widest mb-3 opacity-50">Brand Positioning</div>
            <h3 className="text-2xl md:text-3xl font-black mb-6 max-w-3xl mx-auto">
              Daniel's House should be evaluated as <span className="gradient-text">infrastructure</span> — not just a media buy.
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed text-sm">
              A coordinated content network capable of delivering visibility, engagement, and acquisition at scale. One partnership. Six language markets. Measurable player activity — every month.
            </p>
          </div>
        </div>
      </section>

      <div className="divider-line" />

      {/* ── CONTACT ── */}
      <section id="contact" className="py-28 px-6">
        <div className="max-w-3xl mx-auto text-center">
          {/* Logo mark */}
          <div className="flex items-center justify-center gap-5 mb-10">
            <img src="/1win-logo.png" alt="1win" className="h-16 w-auto object-contain" />
            <span className="gradient-text-gold text-3xl font-black">×</span>
            <img src="/daniel-logo.png" alt="Daniel's Stream House" className="h-40 w-auto object-contain" />
          </div>

          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Let's build something <span className="gradient-text">together</span>
          </h2>
          <p className="text-muted-foreground mb-6 leading-relaxed max-w-lg mx-auto">
            Available to discuss partnership structure, launch planning, exclusivity scope, and performance expectations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mb-6">
            <a
              href="https://t.me/Just_Rick_Studio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #00C6FF, #0072FF)", color: "white" }}
            >
              Telegram: @Just_Rick_Studio <ExternalLink className="w-4 h-4" />
            </a>
          </div>
          <p className="text-xs text-muted-foreground">Direct contact · Fastest response via Telegram</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-3">
            <img src="/1win-logo.png" alt="1win" className="h-7 w-auto object-contain" />
            <span className="gradient-text-gold font-bold">×</span>
            <img src="/daniel-logo.png" alt="Daniel's Stream House" className="h-14 w-auto object-contain" />
          </div>
          <span>© 2025 Just Rick Studio LTD. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
