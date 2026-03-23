import { useState } from "react";
import { Play, Globe, Users, TrendingUp, Zap, ExternalLink } from "lucide-react";

const streamers = [
  {
    name: "Juanma Castillo",
    age: 21,
    description: "Content creator specializing in fashion, beauty pageants, European landmarks, and lifestyle.",
    instagram: "https://www.instagram.com/juanmacastilloo",
    kick: "juanmacastilloo",
    flag: "🇪🇸",
    market: "Spanish",
  },
  {
    name: "Manny Fresh",
    age: 25,
    description: "Loves adrenaline-filled travel and bikes. Brings American culture to Italy. One track reached 100M views.",
    instagram: "https://www.instagram.com/manny_fresh",
    kick: "mannyfreshh",
    flag: "🇺🇸",
    market: "English / Italian",
  },
  {
    name: "Christian Urena",
    age: 23,
    description: "Social media creator who makes TikTok videos with his family and gym content.",
    instagram: "https://www.instagram.com/uree23",
    kick: "christianurena",
    flag: "🇪🇸",
    market: "Spanish",
  },
  {
    name: "Yaya Sillaah",
    age: 20,
    description: "Former football player, passionate about boxing and the gym. Creates hidden pranks and social experiments.",
    instagram: "https://www.instagram.com/_.redboyyy",
    kick: "yayasillaah",
    flag: "🌍",
    market: "Multi-GEO",
  },
];

const influencers = [
  {
    name: "Mai Camelo",
    description: "Content creator and streamer focused on online gaming and casinos, specializing in community building through live streams.",
    instagram: "https://www.instagram.com/ma.camelo",
    kick: "maicamelo",
    flag: "🇧🇷",
    market: "Portuguese",
    isStreamer: true,
  },
  {
    name: "Lux",
    description: "550K+ Instagram subscribers. Avg 600+ concurrent viewers on stream. Travel and lifestyle content creator.",
    instagram: "https://www.instagram.com/lukabojovic23",
    kick: "lux27",
    flag: "🇷🇸",
    market: "European",
    isStreamer: true,
  },
  {
    name: "Allin",
    description: "Former esports athlete and influencer who creates viral videos on social media platforms.",
    instagram: "https://www.instagram.com/allin.az",
    kick: "allinaz",
    flag: "🌍",
    market: "Multi-GEO",
    isStreamer: false,
  },
  {
    name: "Feraru",
    description: "High-stakes gambler turned influencer with a large adult audience.",
    instagram: "https://www.instagram.com/feraru17cm",
    kick: "feraru17cm",
    flag: "🇷🇴",
    market: "Romanian",
    isStreamer: false,
  },
  {
    name: "Barbie Food",
    description: "Lifestyle and food aesthetics blogger from Odesa. Around 400,000 followers.",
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
    description: "Serbian athlete & digital creator. Former junior World and European kickboxing champion, based in Belgrade.",
    instagram: "https://www.instagram.com/nadja_milijancevic",
    kick: null,
    flag: "🇷🇸",
    market: "Serbian / Balkan",
    isStreamer: false,
  },
  {
    name: "Alessia Carlino",
    description: "Italian-born digital creator with a strong personal brand across Instagram and other platforms.",
    instagram: "https://www.instagram.com/alessiacarlino",
    kick: null,
    flag: "🇮🇹",
    market: "Italian",
    isStreamer: false,
  },
];

const languages = [
  { name: "English", description: "Main host and primary anchor market.", flag: "🇬🇧" },
  { name: "Italian", description: "Localized entertainment and player communication.", flag: "🇮🇹" },
  { name: "Spanish", description: "Access to Spanish-speaking audiences across Europe and Latin America.", flag: "🇪🇸" },
  { name: "Portuguese", description: "Coverage for Portuguese-speaking communities.", flag: "🇵🇹" },
  { name: "German", description: "Reach into DACH audiences.", flag: "🇩🇪" },
  { name: "French", description: "Native-language content for French-speaking markets.", flag: "🇫🇷" },
];

const allVideoEmbeds = [
  { kick: "juanmacastilloo", name: "Juanma Castillo", flag: "🇪🇸", market: "Spanish" },
  { kick: "mannyfreshh", name: "Manny Fresh", flag: "🇺🇸", market: "English / Italian" },
  { kick: "christianurena", name: "Christian Urena", flag: "🇪🇸", market: "Spanish" },
  { kick: "yayasillaah", name: "Yaya Sillaah", flag: "🌍", market: "Multi-GEO" },
  { kick: "maicamelo", name: "Mai Camelo", flag: "🇧🇷", market: "Portuguese" },
  { kick: "lux27", name: "Lux", flag: "🇷🇸", market: "European" },
  { kick: "feraru17cm", name: "Feraru", flag: "🇷🇴", market: "Romanian" },
];

function KickVideoEmbed({ channel, name, flag, market }: { channel: string; name: string; flag: string; market: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="rounded-2xl overflow-hidden border border-white/8 bg-card flex flex-col">
      <div className="relative aspect-video bg-black flex-shrink-0">
        {!loaded ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xl">{flag}</span>
              <span className="text-white font-semibold text-sm">{name}</span>
            </div>
            <button onClick={() => setLoaded(true)} className="flex flex-col items-center gap-2 group">
              <div className="w-12 h-12 rounded-full bg-[#53fc18]/90 flex items-center justify-center shadow-xl group-hover:scale-105 transition-transform">
                <Play className="w-5 h-5 text-black ml-0.5" />
              </div>
              <span className="text-[11px] text-white/50">Click to load</span>
            </button>
          </div>
        ) : (
          <iframe src={`https://player.kick.com/${channel}`} className="w-full h-full" allowFullScreen allow="autoplay; encrypted-media" title={name} />
        )}
      </div>
      <div className="px-4 py-3 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-sm">{flag}</span>
            <span className="font-medium text-sm text-foreground">{name}</span>
          </div>
          <span className="text-xs text-muted-foreground">{market}</span>
        </div>
        <a href={`https://kick.com/${channel}`} target="_blank" rel="noopener noreferrer"
          className="text-xs flex items-center gap-1 hover:underline" style={{ color: "#53fc18" }}>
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
          <img src="/partnership-logos.png" alt="1win × Daniel's Stream House" className="h-8 w-auto object-contain" />
          <div className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
            <a href="#about" className="hover:text-foreground transition-colors">About</a>
            <a href="#coverage" className="hover:text-foreground transition-colors">Coverage</a>
            <a href="#metrics" className="hover:text-foreground transition-colors">Metrics</a>
            <a href="#streamers" className="hover:text-foreground transition-colors">Streamers</a>
            <a href="#influencers" className="hover:text-foreground transition-colors">Influencers</a>
            <a href="#videos" className="hover:text-foreground transition-colors">Videos</a>
          </div>
          <a href="#contact" className="px-4 py-2 rounded-lg text-sm font-semibold text-white transition-opacity hover:opacity-80 bg-white/10 border border-white/10">
            Contact
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-blue-600/8 rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-purple-600/6 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-10">
          {/* Big logo block */}
          <img
            src="/partnership-logos.png"
            alt="1win × Daniel's Stream House"
            className="w-full max-w-lg mx-auto object-contain"
          />

          <div>
            <p className="text-muted-foreground text-lg mb-2">Exclusive / Non-Exclusive Streaming Partnership</p>
            <p className="text-muted-foreground max-w-xl mx-auto">
              A premium multi-language casino content network built to turn attention into players.
            </p>
          </div>

          <div className="flex items-center gap-6 text-sm">
            <a href="https://kick.com" target="_blank" rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-foreground text-muted-foreground transition-colors">Kick</a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-foreground text-muted-foreground transition-colors">Instagram</a>
            <a href="https://discord.com" target="_blank" rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-foreground text-muted-foreground transition-colors">Discord</a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="text-sm font-semibold uppercase tracking-widest mb-4 text-muted-foreground">Overview</div>
              <h2 className="text-4xl font-bold mb-6 leading-tight">The casino stream market still lacks the fundamentals needed for reliable growth</h2>
              <div className="space-y-4 mb-8">
                {[
                  "Consistent multi-GEO coverage",
                  "Structured content formats",
                  "Event-driven engagement",
                  "Scalable acquisition systems",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Globe, title: "Multi-Language", desc: "Localized reach across key markets through native-language hosts" },
                { icon: Zap, title: "Event-Driven", desc: "Recurring formats designed to create anticipation and repeat viewing" },
                { icon: Users, title: "Influencer Network", desc: "Guest creators bring fresh audiences and social credibility" },
                { icon: TrendingUp, title: "Acquisition Focus", desc: "Content built to convert attention into measurable player activity" },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="p-5 rounded-2xl bg-card border border-white/5">
                  <Icon className="w-5 h-5 text-muted-foreground mb-3" />
                  <h3 className="font-semibold mb-2 text-sm">{title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Coverage */}
      <section id="coverage" className="py-24 px-6 bg-card/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-sm font-semibold uppercase tracking-widest mb-4 text-muted-foreground">Global Coverage</div>
            <h2 className="text-4xl font-bold mb-4">7 in-house contracted streamers. One unified content engine.</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Daniel's Stream House operates as one unified channel with contracted talent across major European and international language segments.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {languages.map((lang) => (
              <div key={lang.name} className="p-6 rounded-2xl bg-card border border-white/5">
                <div className="text-3xl mb-3">{lang.flag}</div>
                <h3 className="font-bold text-lg mb-1">{lang.name}</h3>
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
            <div className="text-sm font-semibold uppercase tracking-widest mb-4 text-muted-foreground">Current Metrics</div>
            <h2 className="text-4xl font-bold">By the numbers</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {[
              { value: "3.5K", label: "Kick Subscribers", sub: "Established and growing audience base." },
              { value: "2.5K+", label: "Discord Community", sub: "Owned community for retention and activation." },
              { value: "$40K", label: "Avg Deposits", sub: "Average deposits generated per 10 streams." },
            ].map(({ value, label, sub }) => (
              <div key={label} className="p-8 rounded-2xl bg-card border border-white/5 text-center">
                <div className="text-5xl font-bold mb-2 text-foreground">{value}</div>
                <div className="font-semibold mb-1">{label}</div>
                <div className="text-sm text-muted-foreground">{sub}</div>
              </div>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-8 rounded-2xl bg-card border border-white/5 text-center">
              <div className="text-6xl font-bold mb-2">7</div>
              <div className="text-xl font-semibold mb-1">Streamers</div>
              <div className="text-sm text-muted-foreground">Multi-streamer ecosystem supporting scale.</div>
            </div>
            <div className="p-8 rounded-2xl bg-card border border-white/5 text-center">
              <div className="text-6xl font-bold mb-2">1,000+</div>
              <div className="text-xl font-semibold mb-1">Influencers</div>
              <div className="text-sm text-muted-foreground">Influencer network available for guest appearances.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section id="founder" className="py-24 px-6 bg-card/20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-sm font-semibold uppercase tracking-widest mb-4 text-muted-foreground">Founder</div>
            <h2 className="text-4xl font-bold">Daniel House Project</h2>
          </div>
          <div className="p-8 md:p-12 rounded-2xl bg-card border border-white/5">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                <span className="text-xl font-bold text-muted-foreground">D</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-1">Daniel-Levan Lev</h3>
                <p className="text-sm text-muted-foreground mb-5">Founder, Daniel's House — Part of Just Rick Studio LTD</p>
                <div className="space-y-3 text-muted-foreground text-sm leading-relaxed">
                  <p>12 years of experience in the gaming industry — 10 years on the product side (platform development, UX, player behavior) and 2+ years in marketing focused on acquisition, influencer strategy, and growth systems.</p>
                </div>
                <blockquote className="mt-6 pl-4 border-l-2 border-white/10 italic text-muted-foreground text-sm">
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
            <div className="text-sm font-semibold uppercase tracking-widest mb-4 text-muted-foreground">Streamers</div>
            <h2 className="text-4xl font-bold">The Team</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {streamers.map((s) => (
              <div key={s.name} className="p-6 rounded-2xl bg-card border border-white/5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">{s.flag}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold">{s.name}</h3>
                      <span className="text-xs text-muted-foreground">Age {s.age}</span>
                    </div>
                    <div className="inline-block px-2 py-0.5 rounded bg-white/5 text-muted-foreground text-xs mb-3">{s.market}</div>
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
      <section id="influencers" className="py-24 px-6 bg-card/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-sm font-semibold uppercase tracking-widest mb-4 text-muted-foreground">Network</div>
            <h2 className="text-4xl font-bold">Influencers</h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">We have more than 1,000 influencers in our network.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {influencers.map((inf) => (
              <div key={inf.name} className="p-5 rounded-2xl bg-card border border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl">{inf.flag}</span>
                  {inf.isStreamer && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-muted-foreground">Streamer</span>
                  )}
                </div>
                <h3 className="font-bold mb-0.5">{inf.name}</h3>
                <div className="text-xs text-muted-foreground mb-3">{inf.market}</div>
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
        </div>
      </section>

      {/* Videos */}
      <section id="videos" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-sm font-semibold uppercase tracking-widest mb-4 text-muted-foreground">Live Content</div>
            <h2 className="text-4xl font-bold">Streams</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {allVideoEmbeds.map((v) => (
              <KickVideoEmbed key={v.kick} channel={v.kick} name={v.name} flag={v.flag} market={v.market} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6 bg-card/20">
        <div className="max-w-3xl mx-auto text-center">
          <img src="/partnership-logos.png" alt="1win × Daniel's Stream House" className="h-20 mx-auto mb-10 object-contain" />
          <h2 className="text-3xl font-bold mb-4">Exclusive / Non-Exclusive Streaming Partnership</h2>
          <p className="text-muted-foreground mb-10 leading-relaxed">
            For partnership inquiries, reach out directly.
          </p>
          <a
            href="mailto:partnerships@danielshouse.com"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold bg-white text-black hover:bg-white/90 transition-opacity text-sm"
          >
            Get in Touch
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <img src="/partnership-logos.png" alt="1win × Daniel's Stream House" className="h-6 w-auto object-contain" />
          <span>© 2025 Just Rick Studio LTD. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
