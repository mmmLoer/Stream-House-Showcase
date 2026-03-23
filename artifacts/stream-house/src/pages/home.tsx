import { useState } from "react";
import { Play, Globe, Users, TrendingUp, Zap, ExternalLink } from "lucide-react";

function OneWinLogo({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ow-grad" x1="0" y1="0" x2="80" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00C6FF" />
          <stop offset="100%" stopColor="#0072FF" />
        </linearGradient>
      </defs>
      <rect width="80" height="28" rx="6" fill="url(#ow-grad)" />
      <text x="9" y="20" fontFamily="Arial Black, Arial" fontWeight="900" fontSize="16" fill="white" letterSpacing="-0.5">1win</text>
    </svg>
  );
}

function JustRickLogo({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 96 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="96" height="28" rx="6" fill="#1a1a2e" stroke="rgba(139,92,246,0.5)" strokeWidth="1" />
      <text x="8" y="12" fontFamily="Arial" fontWeight="700" fontSize="7" fill="rgba(139,92,246,0.8)" letterSpacing="2">JUST RICK</text>
      <text x="8" y="22" fontFamily="Arial" fontWeight="400" fontSize="7" fill="rgba(255,255,255,0.5)" letterSpacing="1">STUDIO LTD</text>
    </svg>
  );
}

const streamers = [
  {
    name: "Juanma Castillo",
    age: 21,
    description: "Influencer & content creator specializing in fashion, beauty pageants, European landmarks, and lifestyle. Primary Spanish-market anchor for 1win streams.",
    instagram: "https://www.instagram.com/juanmacastilloo",
    kick: "juanmacastilloo",
    flag: "🇪🇸",
    market: "Spanish",
  },
  {
    name: "Manny Fresh",
    age: 25,
    description: "Loves everything adrenaline-filled and travel. Brings authentic American vibe and trap culture to Italy. One track reached 100M views. English/Italian bridge for 1win.",
    instagram: "https://www.instagram.com/manny_fresh",
    kick: "mannyfreshh",
    flag: "🇺🇸",
    market: "English / Italian",
  },
  {
    name: "Christian Urena",
    age: 23,
    description: "Works in social media. Loves making TikTok videos with his family and gym. Built a meaningful subscriber base now considered an achievement.",
    instagram: "https://www.instagram.com/uree23",
    kick: "christianurena",
    flag: "🇪🇸",
    market: "Spanish",
  },
  {
    name: "Yaya Sillaah",
    age: 20,
    description: "Former football player, passionate about boxing and hitting the gym. Shoots hidden pranks and social experiments. Brings raw energy to 1win streams.",
    instagram: "https://www.instagram.com/_.redboyyy",
    kick: "yayasillaah",
    flag: "🌍",
    market: "Multi-GEO",
  },
];

const influencers = [
  {
    name: "Mai Camelo",
    description: "20-year-old content creator and streamer focused on online gaming and casinos, specializing in community building and conversions through live streams.",
    instagram: "https://www.instagram.com/ma.camelo",
    kick: "maicamelo",
    flag: "🇧🇷",
    market: "Portuguese",
    isStreamer: true,
  },
  {
    name: "Lux",
    description: "550K+ Instagram subscribers. AVG 600+ real people on stream. Life-capturing moments from local streets to global views. Travel addict & content creator.",
    instagram: "https://www.instagram.com/lukabojovic23",
    kick: "lux27",
    flag: "🇷🇸",
    market: "European",
    isStreamer: true,
  },
  {
    name: "Allin",
    description: "Former esports athlete and current influencer with an adult audience who creates funny viral videos on social media platforms.",
    instagram: "https://www.instagram.com/allin.az",
    kick: "allinaz",
    flag: "🌍",
    market: "Multi-GEO",
    isStreamer: false,
  },
  {
    name: "Feraru",
    description: "A high-stakes gambler who lost over $3 million at casinos, now an influencer with a large adult audience. Authentic story that resonates.",
    instagram: "https://www.instagram.com/feraru17cm",
    kick: "feraru17cm",
    flag: "🇷🇴",
    market: "Romanian",
    isStreamer: false,
  },
  {
    name: "Barbie Food",
    description: "Blogger from Odesa who creates everyday lifestyle and food aesthetics content. Audience of around 400,000 followers.",
    instagram: "https://www.instagram.com/barbiefood",
    kick: null,
    flag: "🇺🇦",
    market: "Eastern European",
    isStreamer: false,
  },
  {
    name: "Maddy",
    description: "Professional model from Romania. Participates in beauty pageants and follows fashion trends.",
    instagram: "https://www.instagram.com/maddyla",
    kick: null,
    flag: "🇷🇴",
    market: "Romanian",
    isStreamer: false,
  },
  {
    name: "Nadja Milijancevic",
    description: "Serbian athlete & digital creator based in Belgrade. Former junior World and European champion in kickboxing. Combines combat sports authority with social media personality.",
    instagram: "https://www.instagram.com/nadja_milijancevic",
    kick: null,
    flag: "🇷🇸",
    market: "Serbian / Balkan",
    isStreamer: false,
  },
  {
    name: "Alessia Carlino",
    description: "Italian-born digital creator who built a strong personal brand across Instagram and other platforms. Known for her aesthetic style and engaged following.",
    instagram: "https://www.instagram.com/alessiacarlino",
    kick: null,
    flag: "🇮🇹",
    market: "Italian",
    isStreamer: false,
  },
];

const languages = [
  { name: "English", description: "Main host and primary anchor market for 1win.", flag: "🇬🇧" },
  { name: "Italian", description: "Localized entertainment and player communication.", flag: "🇮🇹" },
  { name: "Spanish", description: "Broad access to high-engagement Spanish-speaking audiences.", flag: "🇪🇸" },
  { name: "Portuguese", description: "Coverage for Portuguese-speaking communities.", flag: "🇵🇹" },
  { name: "German", description: "Structured reach into DACH audiences.", flag: "🇩🇪" },
  { name: "French", description: "Native-language content for French-speaking markets.", flag: "🇫🇷" },
];

const allVideoEmbeds = [
  { kick: "juanmacastilloo", name: "Juanma Castillo", flag: "🇪🇸", description: "Spanish-market gaming & lifestyle — 1win streams" },
  { kick: "mannyfreshh", name: "Manny Fresh", flag: "🇺🇸", description: "High-energy English/Italian streams" },
  { kick: "christianurena", name: "Christian Urena", flag: "🇪🇸", description: "Spanish-market social gaming content" },
  { kick: "yayasillaah", name: "Yaya Sillaah", flag: "🌍", description: "Multi-GEO pranks, boxing & gaming" },
  { kick: "maicamelo", name: "Mai Camelo", flag: "🇧🇷", description: "Portuguese casino & community streams" },
  { kick: "lux27", name: "Lux", flag: "🇷🇸", description: "European travel & lifestyle streams — 600+ live viewers" },
  { kick: "feraru17cm", name: "Feraru", flag: "🇷🇴", description: "High-stakes casino content from a credible insider" },
];

function KickVideoEmbed({
  channel, name, flag, description,
}: {
  channel: string; name: string; flag: string; description: string;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="rounded-2xl overflow-hidden border border-white/10 bg-card shadow-lg flex flex-col">
      <div className="relative aspect-video bg-black flex-shrink-0">
        {!loaded ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-b from-black/60 to-black/80">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-2xl">{flag}</span>
              <span className="text-white font-semibold">{name}</span>
            </div>
            <button
              onClick={() => setLoaded(true)}
              className="flex flex-col items-center gap-2 group"
            >
              <div className="w-14 h-14 rounded-full bg-[#53fc18]/90 flex items-center justify-center shadow-2xl group-hover:scale-105 transition-transform">
                <Play className="w-6 h-6 text-black ml-1" />
              </div>
              <span className="text-xs text-white/60">Click to load stream</span>
            </button>
          </div>
        ) : (
          <iframe
            src={`https://player.kick.com/${channel}`}
            className="w-full h-full"
            allowFullScreen
            allow="autoplay; encrypted-media"
            title={name}
          />
        )}
      </div>
      <div className="p-4 flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-sm">{flag}</span>
            <h3 className="font-semibold text-foreground">{name}</h3>
          </div>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
        <a
          href={`https://kick.com/${channel}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0 flex items-center gap-1 text-xs text-[#53fc18] hover:underline mt-0.5"
        >
          Kick <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 backdrop-blur-xl bg-background/80">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <JustRickLogo className="h-7 w-auto" />
            <span className="text-white/20 text-sm">×</span>
            <OneWinLogo className="h-7 w-auto" />
          </div>
          <div className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
            <a href="#offer" className="hover:text-foreground transition-colors">The Offer</a>
            <a href="#coverage" className="hover:text-foreground transition-colors">Coverage</a>
            <a href="#metrics" className="hover:text-foreground transition-colors">Metrics</a>
            <a href="#streamers" className="hover:text-foreground transition-colors">Streamers</a>
            <a href="#influencers" className="hover:text-foreground transition-colors">Influencers</a>
            <a href="#videos" className="hover:text-foreground transition-colors">Videos</a>
          </div>
          <a
            href="#contact"
            className="px-4 py-2 rounded-lg text-sm font-semibold text-black transition-opacity hover:opacity-90"
            style={{ background: "linear-gradient(90deg,#00C6FF,#0072FF)" }}
          >
            Get This Deal
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          {/* Partner logos */}
          <div className="flex items-center justify-center gap-4 mb-10">
            <JustRickLogo className="h-9 w-auto" />
            <span className="text-3xl text-white/20 font-thin">×</span>
            <OneWinLogo className="h-9 w-auto" />
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium mb-8"
            style={{ background: "rgba(0,114,255,0.1)", borderColor: "rgba(0,198,255,0.25)", color: "#00C6FF" }}>
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#00C6FF" }} />
            Exclusive Partnership Proposal for 1win
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            A dedicated{" "}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg,#00C6FF,#0072FF)" }}>
              1win streaming
            </span>{" "}
            network across 6 languages
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Daniel's Stream House brings 7 contracted streamers, 1,000+ influencers, and a multi-GEO content engine—purpose-built to convert live viewers into depositing 1win players.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#offer"
              className="px-8 py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity shadow-lg text-black"
              style={{ background: "linear-gradient(90deg,#00C6FF,#0072FF)", boxShadow: "0 8px 32px rgba(0,114,255,0.35)" }}
            >
              See the Full Offer
            </a>
            <a
              href="#videos"
              className="px-8 py-4 bg-card border border-white/10 text-foreground rounded-xl font-semibold hover:bg-card/80 transition-colors"
            >
              Watch Our Content
            </a>
          </div>
        </div>
      </section>

      {/* The Offer / Why 1win */}
      <section id="offer" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: "#00C6FF" }}>Why This Works for 1win</div>
              <h2 className="text-4xl font-bold mb-6 leading-tight">The casino stream market still lacks what 1win needs to dominate it</h2>
              <div className="space-y-4 mb-8">
                {[
                  "Consistent multi-GEO coverage in 1win's core markets",
                  "Structured content formats with defined event schedules",
                  "Event-driven streams that generate anticipation and repeat deposits",
                  "Performance-tracked acquisition — deposits, not just views",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: "rgba(0,114,255,0.15)", border: "1px solid rgba(0,198,255,0.4)" }}>
                      <div className="w-2 h-2 rounded-full" style={{ background: "#00C6FF" }} />
                    </div>
                    <span className="text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
              <div className="p-5 rounded-xl border" style={{ background: "rgba(0,114,255,0.06)", borderColor: "rgba(0,198,255,0.2)" }}>
                <p className="font-semibold text-foreground">Most streamers deliver views, not players.</p>
                <p className="text-sm text-muted-foreground mt-1">Stream House is built from the ground up around 1win-style acquisition — every stream has a structured hook, live bonus activations, and conversion-optimized calls to action.</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Globe, title: "6 Language Markets", desc: "EN, IT, ES, PT, DE, FR — native-language hosts for 1win's top GEOs" },
                { icon: Zap, title: "Event-Driven Streams", desc: "Recurring formats designed to create anticipation and repeat deposits" },
                { icon: Users, title: "1,000+ Influencers", desc: "Warm audiences brought in by guest creators — social proof at scale" },
                { icon: TrendingUp, title: "Acquisition-First", desc: "$40K avg deposits per 10 streams. Trackable. Scalable." },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="p-5 rounded-2xl bg-card border border-white/5 hover:border-blue-500/20 transition-colors">
                  <Icon className="w-6 h-6 mb-3" style={{ color: "#00C6FF" }} />
                  <h3 className="font-semibold mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Coverage */}
      <section id="coverage" className="py-24 px-6 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: "#00C6FF" }}>Global Coverage</div>
            <h2 className="text-4xl font-bold mb-4">7 in-house contracted streamers streaming 1win. One engine.</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">One unified channel with contracted talent across 1win's top European and international language markets — consistent branding, consistent acquisition.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {languages.map((lang) => (
              <div key={lang.name} className="p-6 rounded-2xl bg-card border border-white/5 hover:border-blue-500/20 transition-all hover:shadow-lg hover:shadow-blue-500/5">
                <div className="text-4xl mb-3">{lang.flag}</div>
                <h3 className="font-bold text-xl mb-2">{lang.name}</h3>
                <p className="text-sm text-muted-foreground">{lang.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section id="metrics" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: "#00C6FF" }}>Proof Points</div>
            <h2 className="text-4xl font-bold">What 1win gets — in numbers</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {[
              { value: "3.5K", label: "Kick Subscribers", sub: "Established and growing — ready to scale with 1win co-branding." },
              { value: "2.5K+", label: "Discord Community", sub: "Owned community for 1win player retention and activation." },
              { value: "$40K", label: "Avg Deposits", sub: "Average deposits generated per 10 streams — trackable ROI." },
            ].map(({ value, label, sub }) => (
              <div key={label} className="p-8 rounded-2xl bg-card border border-white/5 text-center hover:border-blue-500/20 transition-all">
                <div className="text-5xl font-bold mb-2 text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(135deg,#00C6FF,#0072FF)" }}>{value}</div>
                <div className="font-semibold text-lg mb-2">{label}</div>
                <div className="text-sm text-muted-foreground">{sub}</div>
              </div>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-8 rounded-2xl bg-card border border-white/5 text-center">
              <div className="text-6xl font-bold mb-2 text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(135deg,#00C6FF,#0072FF)" }}>7</div>
              <div className="text-xl font-semibold mb-1">Contracted Streamers</div>
              <div className="text-sm text-muted-foreground">Multi-streamer ecosystem — all branded for 1win simultaneously.</div>
            </div>
            <div className="p-8 rounded-2xl bg-card border border-white/5 text-center">
              <div className="text-6xl font-bold mb-2 text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(135deg,#00C6FF,#0072FF)" }}>1,000+</div>
              <div className="text-xl font-semibold mb-1">Influencer Network</div>
              <div className="text-sm text-muted-foreground">Guest creators ready to amplify 1win streams with their own audiences.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section id="founder" className="py-24 px-6 bg-card/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: "#00C6FF" }}>Behind the Offer</div>
            <h2 className="text-4xl font-bold">Daniel House Project</h2>
          </div>
          <div className="p-8 md:p-12 rounded-2xl bg-card border border-white/5">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex flex-col items-center gap-3 flex-shrink-0">
                <div className="w-20 h-20 rounded-2xl border flex items-center justify-center"
                  style={{ background: "rgba(0,114,255,0.1)", borderColor: "rgba(0,198,255,0.25)" }}>
                  <span className="text-2xl font-bold" style={{ color: "#00C6FF" }}>D</span>
                </div>
                <JustRickLogo className="w-24 h-auto" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-1">Daniel-Levan Lev</h3>
                <p className="text-sm mb-4" style={{ color: "#00C6FF" }}>Founder, Daniel's House — Part of Just Rick Studio LTD</p>
                <div className="space-y-3 text-muted-foreground text-sm leading-relaxed">
                  <p>Brings over <strong className="text-foreground">12 years of experience</strong> in the gaming industry — 10 years on the product side (platform development, UX, player behavior) and 2+ years in marketing focused on acquisition, influencer strategy, and growth systems.</p>
                  <p>Daniel's House was created to solve the two biggest gaps in casino influencer marketing: lack of transparency and lack of a structured, scalable acquisition model. This is the offer for 1win.</p>
                </div>
                <blockquote className="mt-6 pl-4 border-l-2 italic text-muted-foreground text-sm" style={{ borderColor: "rgba(0,198,255,0.4)" }}>
                  "Influencer marketing is shifting toward live formats, where authenticity and real-time interaction drive trust. As AI continues to dominate pre-recorded content, live engagement will become the most valuable form of influence."
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Streamers */}
      <section id="streamers" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: "#00C6FF" }}>The Team</div>
            <h2 className="text-4xl font-bold">Streamers — All Contracted for 1win</h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">Every streamer in the network streams exclusively under the 1win brand during their contracted schedule.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {streamers.map((s) => (
              <div key={s.name} className="p-6 rounded-2xl bg-card border border-white/5 hover:border-blue-500/20 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl border flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(0,114,255,0.08)", borderColor: "rgba(0,198,255,0.2)" }}>
                    <span className="text-2xl">{s.flag}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-lg">{s.name}</h3>
                      <span className="text-xs text-muted-foreground">Age {s.age}</span>
                    </div>
                    <div className="inline-block px-2 py-0.5 rounded text-xs font-medium mb-3"
                      style={{ background: "rgba(0,114,255,0.12)", color: "#00C6FF" }}>{s.market}</div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>
                    <div className="flex items-center gap-3 mt-3">
                      <a href={s.instagram} target="_blank" rel="noopener noreferrer"
                        className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
                        Instagram <ExternalLink className="w-3 h-3" />
                      </a>
                      <a href={`https://kick.com/${s.kick}`} target="_blank" rel="noopener noreferrer"
                        className="text-xs flex items-center gap-1 hover:underline" style={{ color: "#53fc18" }}>
                        Kick <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Influencers */}
      <section id="influencers" className="py-24 px-6 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: "#00C6FF" }}>Network</div>
            <h2 className="text-4xl font-bold">Influencers & Guest Streamers</h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">1,000+ influencers ready to bring their audiences into 1win streams as guest appearances, creating social proof and fresh deposits.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {influencers.map((inf) => (
              <div key={inf.name} className="p-5 rounded-2xl bg-card border border-white/5 hover:border-blue-500/20 transition-all">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl">{inf.flag}</span>
                  {inf.isStreamer && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: "rgba(83,252,24,0.1)", color: "#53fc18" }}>
                      Kick Streamer
                    </span>
                  )}
                </div>
                <h3 className="font-bold mb-1">{inf.name}</h3>
                <div className="inline-block px-2 py-0.5 rounded text-xs font-medium mb-3"
                  style={{ background: "rgba(0,114,255,0.1)", color: "#00C6FF" }}>{inf.market}</div>
                <p className="text-xs text-muted-foreground leading-relaxed">{inf.description}</p>
                <div className="flex items-center gap-3 mt-3">
                  <a href={inf.instagram} target="_blank" rel="noopener noreferrer"
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
                    Instagram <ExternalLink className="w-3 h-3" />
                  </a>
                  {inf.kick && (
                    <a href={`https://kick.com/${inf.kick}`} target="_blank" rel="noopener noreferrer"
                      className="text-xs flex items-center gap-1 hover:underline" style={{ color: "#53fc18" }}>
                      Kick <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 p-6 rounded-2xl border text-center"
            style={{ background: "linear-gradient(135deg,rgba(0,114,255,0.08),rgba(139,92,246,0.08))", borderColor: "rgba(0,198,255,0.2)" }}>
            <div className="text-3xl font-bold mb-1 text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg,#00C6FF,#0072FF)" }}>1,000+</div>
            <div className="text-muted-foreground">Influencers in our network — all available as 1win guest streamers</div>
          </div>
        </div>
      </section>

      {/* All Videos */}
      <section id="videos" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: "#00C6FF" }}>Live Content</div>
            <h2 className="text-4xl font-bold">Watch Our Streamers Live</h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">Every streamer is live on Kick. Click any card to load the player. This is exactly what 1win gets — 7 channels, one brand.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allVideoEmbeds.map((v) => (
              <KickVideoEmbed
                key={v.kick}
                channel={v.kick}
                name={v.name}
                flag={v.flag}
                description={v.description}
              />
            ))}
          </div>
          <p className="text-center text-xs text-muted-foreground mt-8">
            All streams are live on{" "}
            <a href="https://kick.com" target="_blank" rel="noopener noreferrer" className="hover:underline" style={{ color: "#53fc18" }}>
              Kick.com
            </a>
            . When not live, past VODs are available on each channel.
          </p>
        </div>
      </section>

      {/* Partnership / CTA */}
      <section id="contact" className="py-24 px-6 bg-card/30">
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 mb-8">
            <JustRickLogo className="h-9 w-auto" />
            <span className="text-3xl text-white/20 font-thin">×</span>
            <OneWinLogo className="h-9 w-auto" />
          </div>
          <div className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: "#00C6FF" }}>Partnership</div>
          <h2 className="text-4xl font-bold mb-6">Let's build the 1win streaming network</h2>
          <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
            Whether exclusive or non-exclusive, Daniel's Stream House delivers a structured, multi-GEO casino content network purpose-built to generate real 1win player acquisition — not just impressions.
          </p>
          <div className="p-8 rounded-2xl bg-card border border-white/5 text-left space-y-5 mb-8">
            {[
              {
                title: "Exclusive Partnership",
                desc: "Full network exclusivity for 1win. Dedicated streamer schedules, co-branded event activations, priority access to the 1,000+ influencer network, and a unified 1win content identity across all 6 language markets.",
              },
              {
                title: "Non-Exclusive Partnership",
                desc: "Flexible access to the Stream House network with structured 1win slots. Full acquisition tracking, influencer guest drops, and event-driven stream formats — without full exclusivity.",
              },
            ].map(({ title, desc }) => (
              <div key={title} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: "rgba(0,114,255,0.15)", border: "1px solid rgba(0,198,255,0.4)" }}>
                  <div className="w-2 h-2 rounded-full" style={{ background: "#00C6FF" }} />
                </div>
                <div>
                  <div className="font-semibold mb-1">{title}</div>
                  <div className="text-sm text-muted-foreground leading-relaxed">{desc}</div>
                </div>
              </div>
            ))}
          </div>
          <a
            href="mailto:partnerships@danielshouse.com"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity shadow-lg text-black text-lg"
            style={{ background: "linear-gradient(90deg,#00C6FF,#0072FF)", boxShadow: "0 8px 32px rgba(0,114,255,0.35)" }}
          >
            Contact Us About 1win
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            <JustRickLogo className="h-7 w-auto" />
            <span className="text-white/10">|</span>
            <span>Daniel's Stream House</span>
          </div>
          <div className="flex items-center gap-2">
            <span>Presented to</span>
            <OneWinLogo className="h-6 w-auto" />
          </div>
          <span>© 2025 Just Rick Studio LTD. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
