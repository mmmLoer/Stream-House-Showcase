import { useState, useRef } from "react";
import { Play, Pause, Volume2, VolumeX, Globe, Users, TrendingUp, Zap } from "lucide-react";

const streamers = [
  {
    name: "Juanma Castillo",
    age: 21,
    description: "Influencer & content creator specializing in fashion, beauty pageants, European landmarks, and lifestyle. Also models occasionally.",
    instagram: "https://www.instagram.com/juanmacastilloo",
    flag: "🇪🇸",
    market: "Spanish",
  },
  {
    name: "Manny Fresh",
    age: 25,
    description: "Follows Jason and loves everything adrenaline-filled and travel. Bikes above everything. Brings American vibe and trap culture to Italy. One track reached 100M views.",
    instagram: "https://www.instagram.com/manny_fresh",
    flag: "🇺🇸",
    market: "English / Italian",
  },
  {
    name: "Christian Urena",
    age: 23,
    description: "Works in social media. Loves making TikTok videos with his family and gym. Built subscriber base that is now considered an achievement.",
    instagram: "https://www.instagram.com/uree23",
    flag: "🇪🇸",
    market: "Spanish",
  },
  {
    name: "Yaya Sillaah",
    age: 20,
    description: "Former football player, now enjoys it and is passionate about boxing and hitting the gym. Shoots hidden pranks and social experiments.",
    instagram: "https://www.instagram.com/_.redboyyy",
    flag: "🌍",
    market: "Multi-GEO",
  },
];

const influencers = [
  {
    name: "Mai Camelo",
    description: "20 years old content creator and streamer focused on online gaming and casinos, specializing in community building and conversions through live streams.",
    instagram: "https://www.instagram.com/ma.camelo",
    flag: "🇧🇷",
    market: "Portuguese",
  },
  {
    name: "Lux",
    description: "550K+ Instagram subscribers. AVG 600+ real people on stream. Life-capturing moments from local streets to global views.",
    instagram: "https://www.instagram.com/lukabojovic23",
    flag: "🇷🇸",
    market: "European",
  },
  {
    name: "Allin",
    description: "Former esports athlete and current influencer with adult audience who creates funny viral videos on social media platforms.",
    instagram: "https://www.instagram.com/allin.az",
    flag: "🌍",
    market: "Multi-GEO",
  },
  {
    name: "Feraru",
    description: "A high-stakes gambler who lost over $3 million at casinos, now an influencer with a large adult audience.",
    instagram: "https://www.instagram.com/feraru17cm",
    flag: "🇷🇴",
    market: "Romanian",
  },
];

const languages = [
  { name: "English", description: "Main host and primary anchor market.", flag: "🇬🇧" },
  { name: "Italian", description: "Localized entertainment and player communication.", flag: "🇮🇹" },
  { name: "Spanish", description: "Broad access to high-engagement Spanish-speaking audiences.", flag: "🇪🇸" },
  { name: "Portuguese", description: "Coverage for Portuguese-speaking communities.", flag: "🇵🇹" },
  { name: "German", description: "Structured reach into DACH audiences.", flag: "🇩🇪" },
  { name: "French", description: "Native-language content for French-speaking markets.", flag: "🇫🇷" },
];

const videos: { id: string; title: string; description: string }[] = [
];

function VideoPlayer({ src, title, description }: { src: string; title: string; description: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (playing) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setPlaying(!playing);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !muted;
    setMuted(!muted);
  };

  return (
    <div className="rounded-2xl overflow-hidden border border-white/10 bg-card shadow-lg group relative">
      <div className="relative aspect-video bg-black">
        <video
          ref={videoRef}
          src={src}
          className="w-full h-full object-cover"
          onEnded={() => setPlaying(false)}
        />
        <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
          <button
            onClick={togglePlay}
            className="w-14 h-14 rounded-full bg-primary flex items-center justify-center shadow-xl hover:scale-105 transition-transform"
          >
            {playing ? <Pause className="w-6 h-6 text-white" /> : <Play className="w-6 h-6 text-white ml-1" />}
          </button>
          <button
            onClick={toggleMute}
            className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            {muted ? <VolumeX className="w-4 h-4 text-white" /> : <Volume2 className="w-4 h-4 text-white" />}
          </button>
        </div>
        {!playing && (
          <button
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center shadow-2xl hover:scale-105 transition-transform backdrop-blur-sm">
              <Play className="w-7 h-7 text-white ml-1" />
            </div>
          </button>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground mt-1">{description}</p>
      </div>
    </div>
  );
}

function KickVideoEmbed({ channelOrUrl, title, description }: { channelOrUrl: string; title: string; description: string }) {
  const [loaded, setLoaded] = useState(false);

  const isUrl = channelOrUrl.startsWith("http");
  const embedSrc = isUrl
    ? channelOrUrl
    : `https://player.kick.com/${channelOrUrl}`;

  return (
    <div className="rounded-2xl overflow-hidden border border-white/10 bg-card shadow-lg">
      <div className="relative aspect-video bg-black">
        {!loaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              onClick={() => setLoaded(true)}
              className="flex flex-col items-center gap-3"
            >
              <div className="w-16 h-16 rounded-full bg-green-500/90 flex items-center justify-center shadow-2xl hover:scale-105 transition-transform">
                <Play className="w-7 h-7 text-white ml-1" />
              </div>
              <span className="text-sm text-muted-foreground">Watch on Kick</span>
            </button>
          </div>
        )}
        {loaded && (
          <iframe
            src={embedSrc}
            className="w-full h-full"
            allowFullScreen
            allow="autoplay; encrypted-media"
            title={title}
          />
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground mt-1">{description}</p>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">

      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 backdrop-blur-xl bg-background/80">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-white font-bold text-sm">SH</span>
            </div>
            <span className="font-bold text-lg tracking-tight">Daniel's Stream House</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#about" className="hover:text-foreground transition-colors">About</a>
            <a href="#coverage" className="hover:text-foreground transition-colors">Coverage</a>
            <a href="#metrics" className="hover:text-foreground transition-colors">Metrics</a>
            <a href="#streamers" className="hover:text-foreground transition-colors">Streamers</a>
            <a href="#influencers" className="hover:text-foreground transition-colors">Influencers</a>
            <a href="#videos" className="hover:text-foreground transition-colors">Videos</a>
          </div>
          <a
            href="#contact"
            className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Partner With Us
          </a>
        </div>
      </nav>

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Exclusive / Non-Exclusive Streaming Partnership
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            A premium{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">
              multi-language
            </span>{" "}
            casino content network
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Built to turn attention into players. Daniel's Stream House operates as one unified channel with in-house contracted talent across major European and international language segments.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#streamers"
              className="px-8 py-4 bg-primary text-white rounded-xl font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-primary/25"
            >
              Meet Our Streamers
            </a>
            <a
              href="#metrics"
              className="px-8 py-4 bg-card border border-white/10 text-foreground rounded-xl font-semibold hover:bg-card/80 transition-colors"
            >
              View Metrics
            </a>
          </div>
        </div>
      </section>

      <section id="about" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="text-primary text-sm font-semibold uppercase tracking-widest mb-4">Market Gap</div>
              <h2 className="text-4xl font-bold mb-6 leading-tight">The casino stream market still lacks the fundamentals needed for reliable growth</h2>
              <div className="space-y-4">
                {[
                  "Consistent multi-GEO coverage",
                  "Structured content formats",
                  "Event-driven engagement",
                  "Scalable acquisition systems",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center flex-shrink-0">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <span className="text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
              <p className="mt-8 text-lg font-semibold text-foreground">Most streamers deliver views, not players.</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Globe, title: "Multi-Language", desc: "Localized reach across key markets through native-language hosts" },
                { icon: Zap, title: "Event-Driven", desc: "Recurring formats designed to create anticipation and repeat viewing" },
                { icon: Users, title: "Influencer Network", desc: "Guest creators bring fresh audiences and social credibility" },
                { icon: TrendingUp, title: "Acquisition Focus", desc: "Content built to convert attention into measurable player activity" },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="p-5 rounded-2xl bg-card border border-white/5 hover:border-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary mb-3" />
                  <h3 className="font-semibold mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="coverage" className="py-24 px-6 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-primary text-sm font-semibold uppercase tracking-widest mb-4">Global Coverage</div>
            <h2 className="text-4xl font-bold mb-4">7 in-house contracted streamers. One unified content engine.</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Daniel's Stream House operates as one unified channel with in-house contracted talent across major European and international language segments.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {languages.map((lang) => (
              <div key={lang.name} className="p-6 rounded-2xl bg-card border border-white/5 hover:border-primary/20 transition-all hover:shadow-lg hover:shadow-primary/5">
                <div className="text-4xl mb-3">{lang.flag}</div>
                <h3 className="font-bold text-xl mb-2">{lang.name}</h3>
                <p className="text-sm text-muted-foreground">{lang.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="metrics" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-primary text-sm font-semibold uppercase tracking-widest mb-4">Proof Points</div>
            <h2 className="text-4xl font-bold">Current Metrics</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              { value: "3.5K", label: "Kick Subscribers", sub: "Established and growing audience base." },
              { value: "2.5K+", label: "Discord Community", sub: "Owned community for retention and activation." },
              { value: "$40K", label: "Avg Deposits", sub: "Average deposits generated per 10 streams." },
            ].map(({ value, label, sub }) => (
              <div key={label} className="p-8 rounded-2xl bg-card border border-white/5 text-center hover:border-primary/20 transition-all">
                <div className="text-5xl font-bold text-primary mb-2">{value}</div>
                <div className="font-semibold text-lg mb-2">{label}</div>
                <div className="text-sm text-muted-foreground">{sub}</div>
              </div>
            ))}
          </div>
          <div className="p-8 rounded-2xl bg-gradient-to-r from-primary/10 to-purple-500/10 border border-primary/20 text-center">
            <div className="text-6xl font-bold text-primary mb-2">7</div>
            <div className="text-2xl font-semibold mb-2">Streamers</div>
            <div className="text-muted-foreground">Multi-streamer ecosystem supporting scale.</div>
          </div>
        </div>
      </section>

      <section id="founder" className="py-24 px-6 bg-card/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-primary text-sm font-semibold uppercase tracking-widest mb-4">Founder</div>
            <h2 className="text-4xl font-bold">Daniel House Project</h2>
          </div>
          <div className="p-8 md:p-12 rounded-2xl bg-card border border-white/5">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-20 h-20 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center flex-shrink-0">
                <span className="text-2xl font-bold text-primary">D</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-1">Daniel-Levan Lev</h3>
                <p className="text-primary text-sm mb-4">Founder, Daniel's House — Part of Just Rick Studio LTD</p>
                <div className="space-y-3 text-muted-foreground">
                  <p>Brings over <strong className="text-foreground">12 years of experience</strong> in the gaming industry, including 10 years on the product side working on platform development, user experience, and player behavior, and more than 2 years in marketing focused on acquisition, influencer strategy, and growth systems.</p>
                  <p>Daniel's House was created to address the lack of transparency in influencer marketing and the need for a more structured and scalable acquisition model.</p>
                </div>
                <blockquote className="mt-6 pl-4 border-l-2 border-primary/40 italic text-muted-foreground">
                  "Influencer marketing is shifting toward live formats, where authenticity and real-time interaction drive trust. As AI continues to dominate pre-recorded content, live engagement will become the most valuable form of influence."
                </blockquote>
                <p className="mt-4 text-sm text-muted-foreground font-medium">Mission: To build a new generation of gaming marketing focused on live content, real engagement, multi-GEO scalability, and performance-driven acquisition.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="streamers" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-primary text-sm font-semibold uppercase tracking-widest mb-4">The Team</div>
            <h2 className="text-4xl font-bold">Our Streamers</h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">Each streamer brings a unique audience, language market, and content style to the network.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {streamers.map((s) => (
              <div key={s.name} className="p-6 rounded-2xl bg-card border border-white/5 hover:border-primary/20 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">{s.flag}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-lg">{s.name}</h3>
                      <span className="text-xs text-muted-foreground">Age {s.age}</span>
                    </div>
                    <div className="inline-block px-2 py-0.5 rounded bg-primary/10 text-primary text-xs font-medium mb-3">{s.market}</div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>
                    <a
                      href={s.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 mt-3 text-xs text-primary hover:underline"
                    >
                      Instagram ↗
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="influencers" className="py-24 px-6 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-primary text-sm font-semibold uppercase tracking-widest mb-4">Network</div>
            <h2 className="text-4xl font-bold">Influencers</h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">Guest creators who bring fresh audiences and social credibility to streams. We have more than 1,000 influencers in our network.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {influencers.map((inf) => (
              <div key={inf.name} className="p-5 rounded-2xl bg-card border border-white/5 hover:border-primary/20 transition-all">
                <div className="text-3xl mb-3">{inf.flag}</div>
                <h3 className="font-bold mb-1">{inf.name}</h3>
                <div className="inline-block px-2 py-0.5 rounded bg-primary/10 text-primary text-xs font-medium mb-3">{inf.market}</div>
                <p className="text-xs text-muted-foreground leading-relaxed">{inf.description}</p>
                <a
                  href={inf.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 mt-3 text-xs text-primary hover:underline"
                >
                  Instagram ↗
                </a>
              </div>
            ))}
          </div>
          <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-primary/10 to-purple-500/10 border border-primary/20 text-center">
            <div className="text-3xl font-bold text-primary mb-1">1,000+</div>
            <div className="text-muted-foreground">Influencers in our network and growing</div>
          </div>
        </div>
      </section>

      <section id="videos" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-primary text-sm font-semibold uppercase tracking-widest mb-4">Live Content</div>
            <h2 className="text-4xl font-bold">Watch Our Streams</h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">Tune in to our live streams and past content on Kick.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <KickVideoEmbed
              channelOrUrl="juanmacastilloo"
              title="Juanma Castillo — Live"
              description="Spanish-market gaming & lifestyle streams from Juanma."
            />
            <KickVideoEmbed
              channelOrUrl="manny_fresh"
              title="Manny Fresh — Live"
              description="High-energy English/Italian streams with Manny."
            />
            <KickVideoEmbed
              channelOrUrl="christianurena"
              title="Christian Urena — Live"
              description="Spanish-market social gaming content."
            />
          </div>
          <p className="text-center text-sm text-muted-foreground mt-8">
            Click any stream card to load the live player. Additional content available on{" "}
            <a href="https://kick.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
              Kick.com
            </a>
          </p>
        </div>
      </section>

      <section id="contact" className="py-24 px-6 bg-card/30">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-primary text-sm font-semibold uppercase tracking-widest mb-4">Partnership</div>
          <h2 className="text-4xl font-bold mb-6">Ready to Partner?</h2>
          <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
            Whether you're looking for an exclusive or non-exclusive streaming partnership, Daniel's Stream House delivers structured, multi-GEO casino content built for real player acquisition.
          </p>
          <div className="p-8 rounded-2xl bg-card border border-white/5 text-left space-y-4 mb-8">
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                <div className="w-2 h-2 rounded-full bg-primary" />
              </div>
              <div>
                <div className="font-semibold mb-1">Exclusive Partnership</div>
                <div className="text-sm text-muted-foreground">Full network exclusivity with dedicated streamer schedules, co-branded events, and priority influencer access.</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                <div className="w-2 h-2 rounded-full bg-primary" />
              </div>
              <div>
                <div className="font-semibold mb-1">Non-Exclusive Partnership</div>
                <div className="text-sm text-muted-foreground">Flexible access to our streamer and influencer network with measurable acquisition tracking.</div>
              </div>
            </div>
          </div>
          <a
            href="mailto:partnerships@danielshouse.com"
            className="inline-flex items-center gap-2 px-10 py-4 bg-primary text-white rounded-xl font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-primary/25 text-lg"
          >
            Get In Touch
          </a>
        </div>
      </section>

      <footer className="border-t border-white/5 py-8 px-6 text-center text-sm text-muted-foreground">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
            <span className="text-white font-bold text-xs">SH</span>
          </div>
          <span className="font-semibold text-foreground">Daniel's Stream House</span>
        </div>
        <p>Part of Just Rick Studio LTD. All rights reserved.</p>
      </footer>
    </div>
  );
}
