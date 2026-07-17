import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Flame, Zap, Trophy, ShieldCheck, Gem, Headphones, Star,
  Play, ImageIcon, Crosshair, User, RectangleHorizontal, Film, Youtube,
  MessageCircle, Instagram, Send, Mail, ChevronUp, Lock, LogOut,
  Plus, Trash2, Save, Crown, Swords, Target
} from "lucide-react";

// ---------- Storage helpers ----------
const STORE_KEY = "jawadxbeast-site-data";

const DEFAULT_DATA = {
  announcement: "⚡ Slots open for July — 20% off Kill Feed edits this week only ⚡",
  reviews: [
    { id: "r1", name: "Rayhan_YT", text: "Cleanest kill feed edit I've ever gotten. Delivered in 18 hours.", rating: 5 },
    { id: "r2", name: "ShadowFF", text: "My thumbnail CTR literally doubled after this rework.", rating: 5 },
    { id: "r3", name: "Ateeb Gaming", text: "Profile design looks like an esports org now. Worth every rupee.", rating: 5 },
  ],
  rates: [
    { id: "p1", name: "Kill Feed", price: "800", unit: "PKR / edit", popular: false },
    { id: "p2", name: "Montage (60-90s)", price: "2500", unit: "PKR / video", popular: true },
    { id: "p3", name: "Thumbnail", price: "500", unit: "PKR / design", popular: false },
    { id: "p4", name: "Profile Rework", price: "1200", unit: "PKR / package", popular: false },
  ],
  social: {
    whatsapp: "https://wa.me/923000000000",
    tiktok: "https://tiktok.com/@jawadxbeast",
    youtube: "https://youtube.com/@jawadxbeast",
  },
};

async function loadData() {
  try {
    const res = await window.storage.get(STORE_KEY, true);
    if (res && res.value) return JSON.parse(res.value);
  } catch (e) {}
  return DEFAULT_DATA;
}
async function saveData(data) {
  try {
    await window.storage.set(STORE_KEY, JSON.stringify(data), true);
    return true;
  } catch (e) {
    return false;
  }
}

// ---------- Kill-feed ticker (signature element) ----------
const KILL_EVENTS = [
  "JawadXBeast eliminated FILLER_PLACEHOLDER with M416",
  "CLIENT_ORDER delivered — Kill Feed Pack",
  "JawadXBeast knocked SlowEditors with AWM",
  "NEW REVIEW +5★ received",
  "JawadXBeast eliminated CheapEditz with Groza",
  "RENDER complete — 4K Export Ready",
  "JawadXBeast is on a killing spree — 3 orders delivered today",
];

function KillFeedTicker() {
  return (
    <div className="w-full overflow-hidden border-y border-white/10 bg-black/60 backdrop-blur-sm py-2.5">
      <div className="flex whitespace-nowrap animate-killfeed">
        {[...KILL_EVENTS, ...KILL_EVENTS].map((ev, i) => (
          <span key={i} className="mx-6 inline-flex items-center gap-2 text-[11px] tracking-wide font-mono text-amber-300/90">
            <Skull className="w-3 h-3 text-rose-500" />
            {ev}
          </span>
        ))}
      </div>
    </div>
  );
}
function Skull(props) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2a8 8 0 0 0-8 8c0 3 1.5 5 3 6.5V20a1 1 0 0 0 1 1h1.5v-2h1v2h2v-2h1v2H16a1 1 0 0 0 1-1v-3.5c1.5-1.5 3-3.5 3-6.5a8 8 0 0 0-8-8z" />
      <circle cx="9" cy="10" r="1.2" fill="currentColor" />
      <circle cx="15" cy="10" r="1.2" fill="currentColor" />
    </svg>
  );
}

// ---------- Particles background ----------
function Particles() {
  const dots = Array.from({ length: 36 });
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {dots.map((_, i) => {
        const left = Math.random() * 100;
        const delay = Math.random() * 8;
        const dur = 6 + Math.random() * 10;
        const size = Math.random() < 0.7 ? 1.5 : 2.5;
        return (
          <span
            key={i}
            className="absolute rounded-full bg-cyan-400/40"
            style={{
              left: `${left}%`,
              bottom: "-10px",
              width: size,
              height: size,
              animation: `floatUp ${dur}s linear ${delay}s infinite`,
            }}
          />
        );
      })}
    </div>
  );
}

// ---------- Mouse glow ----------
function useMouseGlow() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handler = (e) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };
    el.addEventListener("mousemove", handler);
    return () => el.removeEventListener("mousemove", handler);
  }, []);
  return ref;
}

// ---------- Counter ----------
function Counter({ to, suffix = "" }) {
  const [n, setN] = useState(0);
  const ref = useRef(null);
  const done = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !done.current) {
          done.current = true;
          const start = performance.now();
          const dur = 1400;
          const tick = (t) => {
            const p = Math.min(1, (t - start) / dur);
            setN(Math.floor(p * to));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

const CATEGORIES = ["Montage", "Thumbnail", "Kill Feed", "Profile Design", "Banner", "Shorts", "Reels"];
const CATEGORY_ICON = {
  Montage: Film, Thumbnail: ImageIcon, "Kill Feed": Crosshair, "Profile Design": User,
  Banner: RectangleHorizontal, Shorts: Play, Reels: Play,
};
const GALLERY_ITEMS = Array.from({ length: 14 }).map((_, i) => ({
  id: i,
  category: CATEGORIES[i % CATEGORIES.length],
  hue: (i * 47) % 360,
}));

const FEATURES = [
  { icon: Gem, title: "Premium Quality", desc: "Every frame color-graded and polished." },
  { icon: Zap, title: "Fast Delivery", desc: "Most orders shipped within 24 hours." },
  { icon: Trophy, title: "Affordable Prices", desc: "Pro-level editing, student-friendly rates." },
  { icon: Flame, title: "Professional Editing", desc: "Cuts, transitions & FX built for PUBG." },
  { icon: Headphones, title: "24/7 Support", desc: "Always reachable on WhatsApp." },
  { icon: ShieldCheck, title: "High Resolution", desc: "Clean 4K exports, no compression loss." },
  { icon: Swords, title: "Best Effects", desc: "Signature kill-feed & impact FX library." },
  { icon: Star, title: "Client Satisfaction", desc: "100+ five-star reviews and counting." },
];

export default function App() {
  const [data, setData] = useState(DEFAULT_DATA);
  const [loading, setLoading] = useState(true);
  const [route, setRoute] = useState("site"); // site | login | admin
  const [activeCat, setActiveCat] = useState("Montage");
  const [showTop, setShowTop] = useState(false);
  const heroRef = useMouseGlow();

  useEffect(() => {
    (async () => {
      const d = await loadData();
      setData(d);
      setLoading(false);
    })();
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const persist = useCallback(async (next) => {
    setData(next);
    await saveData(next);
  }, []);

  if (route === "login") {
    return <AdminLogin onBack={() => setRoute("site")} onSuccess={() => setRoute("admin")} />;
  }
  if (route === "admin") {
    return (
      <AdminDashboard
        data={data}
        onSave={persist}
        onExit={() => setRoute("site")}
      />
    );
  }

  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-x-hidden" style={{ fontFamily: "Inter, sans-serif" }}>
      <GlobalStyles />

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md bg-black/50 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between">
          <span className="text-lg tracking-widest font-bold" style={{ fontFamily: "Orbitron, sans-serif" }}>
            <span className="bg-gradient-to-r from-cyan-400 via-violet-400 to-amber-300 bg-clip-text text-transparent">
              JAWADXBEAST
            </span>
          </span>
          <div className="hidden md:flex items-center gap-7 text-sm text-gray-300">
            <a href="#gallery" className="hover:text-cyan-300 transition">Gallery</a>
            <a href="#work" className="hover:text-cyan-300 transition">My Edits</a>
            <a href="#reviews" className="hover:text-cyan-300 transition">Reviews</a>
            <a href="#rates" className="hover:text-cyan-300 transition">Rates</a>
            <a href="#contact" className="hover:text-cyan-300 transition">Contact</a>
          </div>
          <a href={data.social.whatsapp} target="_blank" rel="noreferrer"
             className="text-xs font-semibold px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:shadow-[0_0_20px_rgba(34,211,238,0.6)] transition">
            Order Now
          </a>
        </div>
      </nav>

      {/* announcement */}
      {data.announcement && (
        <div className="pt-14 text-center text-[11px] sm:text-xs py-1.5 bg-violet-950/60 text-violet-200 tracking-wide">
          {data.announcement}
        </div>
      )}

      {/* HERO */}
      <header
        ref={heroRef}
        className="relative min-h-[92vh] flex flex-col items-center justify-center text-center px-5 hero-glow"
      >
        <Particles />
        <div className="absolute inset-0 pointer-events-none" style={{
          background: "radial-gradient(60% 50% at 50% 20%, rgba(139,92,246,0.25), transparent 70%)"
        }} />
        <div className="relative z-10 flex flex-col items-center">
          <span className="mb-4 inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.3em] text-cyan-300/80 border border-cyan-400/30 rounded-full px-4 py-1">
            <Crown className="w-3.5 h-3.5" /> #1 RATED PUBG EDITOR
          </span>
          <h1
            className="text-5xl sm:text-7xl font-black tracking-tight leading-none glitch-text"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            JAWAD<span className="bg-gradient-to-r from-cyan-400 via-violet-400 to-amber-300 bg-clip-text text-transparent">X</span>BEAST
          </h1>
          <p className="mt-5 text-base sm:text-lg text-gray-300 max-w-xl">
            Professional PUBG Mobile Editor — Premium Kill Feeds, Montages & Channel Branding built to make you look elite.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a href={data.social.whatsapp} target="_blank" rel="noreferrer"
               className="px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-violet-600 to-cyan-500 hover:shadow-[0_0_30px_rgba(139,92,246,0.6)] transition">
              Order Now
            </a>
            <a href="#work" className="px-6 py-3 rounded-xl font-semibold border border-white/20 hover:border-cyan-400/60 hover:text-cyan-300 transition">
              View My Work
            </a>
            <a href={data.social.whatsapp} target="_blank" rel="noreferrer"
               className="px-6 py-3 rounded-xl font-semibold border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/10 transition flex items-center gap-2">
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
          </div>
        </div>
      </header>

      <KillFeedTicker />

      {/* STATS */}
      <section className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 px-5 py-14 text-center">
        {[
          { to: 500, label: "Orders Delivered", suf: "+" },
          { to: 3, label: "Years Experience", suf: "+" },
          { to: 24, label: "Avg. Turnaround (hrs)", suf: "h" },
          { to: 100, label: "5-Star Reviews", suf: "+" },
        ].map((s, i) => (
          <div key={i}>
            <div className="text-3xl sm:text-4xl font-black text-cyan-300" style={{ fontFamily: "Orbitron, sans-serif" }}>
              <Counter to={s.to} suffix={s.suf} />
            </div>
            <div className="text-xs text-gray-400 mt-1 tracking-wide">{s.label}</div>
          </div>
        ))}
      </section>

      {/* FEATURES */}
      <section className="max-w-6xl mx-auto px-5 py-16">
        <SectionHeading eyebrow="Why Choose Me" title="Built For Creators Who Refuse To Look Average" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {FEATURES.map((f, i) => (
            <div key={i} className="group relative rounded-2xl p-5 border border-white/10 bg-white/[0.03] backdrop-blur-sm hover:border-cyan-400/40 transition-all hover:-translate-y-1">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-600/30 to-cyan-500/30 flex items-center justify-center mb-4 group-hover:scale-110 transition">
                <f.icon className="w-5 h-5 text-cyan-300" />
              </div>
              <h3 className="font-semibold text-sm mb-1">{f.title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="max-w-6xl mx-auto px-5 py-16">
        <SectionHeading eyebrow="Gallery" title="Every Category. Zero Compromise." />
        <div className="flex flex-wrap gap-2 mt-8 justify-center">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCat(c)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium border transition ${
                activeCat === c
                  ? "bg-cyan-500/20 border-cyan-400 text-cyan-200"
                  : "border-white/15 text-gray-400 hover:border-white/30"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mt-8">
          {GALLERY_ITEMS.filter((g) => g.category === activeCat).map((g) => {
            const Icon = CATEGORY_ICON[g.category] || ImageIcon;
            return (
              <div
                key={g.id}
                className="relative aspect-[4/5] rounded-xl overflow-hidden border border-white/10 group cursor-pointer"
                style={{ background: `linear-gradient(160deg, hsl(${g.hue},70%,18%), #050505)` }}
              >
                <div className="absolute inset-0 flex items-center justify-center opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-transform">
                  <Icon className="w-9 h-9 text-white/70" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-2.5 bg-gradient-to-t from-black/90 to-transparent">
                  <span className="text-[10px] font-mono tracking-wide text-cyan-300">{g.category}</span>
                </div>
                <div className="absolute inset-0 border border-cyan-400/0 group-hover:border-cyan-400/50 rounded-xl transition" />
              </div>
            );
          })}
        </div>
      </section>

      {/* MY EDITS / PORTFOLIO */}
      <section id="work" className="max-w-6xl mx-auto px-5 py-16">
        <SectionHeading eyebrow="Portfolio" title="Before The Edit. After The Beast." />
        <div className="grid sm:grid-cols-3 gap-5 mt-10">
          {Array.from({ length: 6 }).map((_, i) => (
            <BeforeAfterCard key={i} idx={i} />
          ))}
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className="max-w-6xl mx-auto px-5 py-16">
        <SectionHeading eyebrow="Testimonials" title="Trusted By Creators Across The Region" />
        <div className="grid sm:grid-cols-3 gap-5 mt-10">
          {data.reviews.map((r) => (
            <div key={r.id} className="rounded-2xl p-5 border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent">
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-sm text-gray-300 leading-relaxed">"{r.text}"</p>
              <p className="text-xs text-cyan-300 mt-4 font-mono">— {r.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* RATES */}
      <section id="rates" className="max-w-6xl mx-auto px-5 py-16">
        <SectionHeading eyebrow="Pricing" title="Simple Rates. Elite Results." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {data.rates.map((p) => (
            <div
              key={p.id}
              className={`relative rounded-2xl p-6 border transition hover:-translate-y-1 ${
                p.popular ? "border-amber-400/60 bg-amber-400/[0.06]" : "border-white/10 bg-white/[0.03]"
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-bold px-3 py-1 rounded-full bg-amber-400 text-black">
                  MOST POPULAR
                </span>
              )}
              <h3 className="text-sm font-semibold text-gray-200">{p.name}</h3>
              <div className="mt-3 text-2xl font-black" style={{ fontFamily: "Orbitron, sans-serif" }}>
                {p.price}
                <span className="text-xs text-gray-400 font-normal ml-1">{p.unit}</span>
              </div>
              <a href={data.social.whatsapp} target="_blank" rel="noreferrer"
                 className="mt-5 block text-center text-xs font-semibold py-2 rounded-lg border border-cyan-400/40 text-cyan-300 hover:bg-cyan-400/10 transition">
                Order
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative max-w-5xl mx-auto px-5 py-20 text-center">
        <div className="absolute inset-0 -z-10 opacity-40" style={{
          background: "radial-gradient(50% 60% at 50% 50%, rgba(34,211,238,0.15), transparent 70%)"
        }} />
        <SectionHeading eyebrow="Get In Touch" title="Ready To Make Your Channel Look Elite?" center />
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          {[
            { icon: MessageCircle, label: "WhatsApp", href: data.social.whatsapp, color: "from-emerald-500 to-teal-500" },
            { icon: Send, label: "TikTok", href: data.social.tiktok, color: "from-pink-500 to-rose-500" },
            { icon: Youtube, label: "YouTube", href: data.social.youtube, color: "from-red-500 to-rose-600" },
            { icon: Instagram, label: "Instagram", href: "#", color: "from-fuchsia-500 to-purple-600" },
            { icon: Mail, label: "Email", href: "#", color: "from-cyan-500 to-blue-600" },
          ].map((c, i) => (
            <a key={i} href={c.href} target="_blank" rel="noreferrer"
               className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r ${c.color} hover:shadow-[0_0_25px_rgba(255,255,255,0.25)] transition`}>
              <c.icon className="w-4 h-4" /> {c.label}
            </a>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 mt-10">
        <div className="h-[2px] w-full bg-gradient-to-r from-cyan-400 via-violet-500 to-amber-300 animate-pulse" />
        <div className="max-w-6xl mx-auto px-5 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <span>© {new Date().getFullYear()} JawadXBeast. All rights reserved.</span>
          <button onClick={() => setRoute("login")} className="text-gray-600 hover:text-cyan-400 transition flex items-center gap-1">
            <Lock className="w-3 h-3" /> Admin
          </button>
        </div>
      </footer>

      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 w-11 h-11 rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center shadow-lg hover:shadow-[0_0_20px_rgba(139,92,246,0.7)] transition z-40"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}

function SectionHeading({ eyebrow, title, center = true }) {
  return (
    <div className={center ? "text-center" : ""}>
      <span className="text-[11px] font-mono tracking-[0.3em] text-cyan-400/80">{eyebrow.toUpperCase()}</span>
      <h2 className="text-2xl sm:text-3xl font-bold mt-2" style={{ fontFamily: "Orbitron, sans-serif" }}>
        {title}
      </h2>
    </div>
  );
}

function BeforeAfterCard({ idx }) {
  const [after, setAfter] = useState(false);
  return (
    <div
      onMouseEnter={() => setAfter(true)}
      onMouseLeave={() => setAfter(false)}
      className="relative aspect-video rounded-xl overflow-hidden border border-white/10 cursor-pointer"
      style={{
        background: after
          ? `linear-gradient(135deg, hsl(${190 + idx * 20},70%,20%), #000)`
          : `linear-gradient(135deg, #1a1a1a, #050505)`,
        transition: "background 0.4s ease",
      }}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <Target className={`w-8 h-8 transition ${after ? "text-cyan-300 scale-110" : "text-gray-600"}`} />
      </div>
      <span className="absolute top-2 left-2 text-[10px] font-mono px-2 py-0.5 rounded bg-black/70 text-gray-300">
        {after ? "AFTER" : "BEFORE"}
      </span>
    </div>
  );
}

// ---------------- ADMIN ----------------
function AdminLogin({ onBack, onSuccess }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");

  const submit = (e) => {
    e.preventDefault();
    // Demo-only credential check. In production, replace with real hashed auth.
    if (user === "JawadXBeast" && pass === "JawadXBeast") {
      onSuccess();
    } else {
      setErr("Invalid username or password.");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-5" style={{ fontFamily: "Inter, sans-serif" }}>
      <GlobalStyles />
      <div className="absolute inset-0 opacity-30" style={{
        background: "radial-gradient(40% 40% at 50% 30%, rgba(139,92,246,0.25), transparent 70%)"
      }} />
      <form onSubmit={submit} className="relative z-10 w-full max-w-sm rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md p-7">
        <div className="flex items-center gap-2 mb-6">
          <Lock className="w-4 h-4 text-cyan-300" />
          <span className="text-sm tracking-widest font-semibold" style={{ fontFamily: "Orbitron, sans-serif" }}>ADMIN ACCESS</span>
        </div>
        <label className="text-xs text-gray-400">Username</label>
        <input value={user} onChange={(e) => setUser(e.target.value)}
               className="w-full mt-1 mb-4 px-3 py-2 rounded-lg bg-black/40 border border-white/15 text-sm outline-none focus:border-cyan-400" />
        <label className="text-xs text-gray-400">Password</label>
        <input type="password" value={pass} onChange={(e) => setPass(e.target.value)}
               className="w-full mt-1 mb-2 px-3 py-2 rounded-lg bg-black/40 border border-white/15 text-sm outline-none focus:border-cyan-400" />
        {err && <p className="text-xs text-rose-400 mb-3">{err}</p>}
        <button type="submit" className="w-full mt-3 py-2.5 rounded-lg font-semibold text-sm bg-gradient-to-r from-violet-600 to-cyan-500 hover:shadow-[0_0_20px_rgba(139,92,246,0.6)] transition">
          Login
        </button>
        <button type="button" onClick={onBack} className="w-full mt-3 text-xs text-gray-500 hover:text-gray-300 transition">
          ← Back to site
        </button>
      </form>
    </div>
  );
}

function AdminDashboard({ data, onSave, onExit }) {
  const [tab, setTab] = useState("reviews");
  const [draft, setDraft] = useState(data);
  const [savedFlash, setSavedFlash] = useState(false);

  const save = async () => {
    await onSave(draft);
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 1500);
  };

  const updateReview = (id, field, val) =>
    setDraft((d) => ({ ...d, reviews: d.reviews.map((r) => (r.id === id ? { ...r, [field]: val } : r)) }));
  const addReview = () =>
    setDraft((d) => ({ ...d, reviews: [...d.reviews, { id: "r" + Date.now(), name: "New Client", text: "Great work!", rating: 5 }] }));
  const removeReview = (id) => setDraft((d) => ({ ...d, reviews: d.reviews.filter((r) => r.id !== id) }));

  const updateRate = (id, field, val) =>
    setDraft((d) => ({ ...d, rates: d.rates.map((r) => (r.id === id ? { ...r, [field]: val } : r)) }));
  const addRate = () =>
    setDraft((d) => ({ ...d, rates: [...d.rates, { id: "p" + Date.now(), name: "New Service", price: "0", unit: "PKR", popular: false }] }));
  const removeRate = (id) => setDraft((d) => ({ ...d, rates: d.rates.filter((r) => r.id !== id) }));

  const tabs = [
    { id: "reviews", label: "Reviews" },
    { id: "rates", label: "Rate List" },
    { id: "social", label: "Social Links" },
    { id: "announcement", label: "Announcement" },
  ];

  return (
    <div className="min-h-screen bg-black text-white flex" style={{ fontFamily: "Inter, sans-serif" }}>
      <GlobalStyles />
      {/* sidebar */}
      <aside className="w-56 border-r border-white/10 p-5 flex flex-col">
        <span className="text-sm font-bold tracking-widest mb-8" style={{ fontFamily: "Orbitron, sans-serif" }}>
          <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">ADMIN</span>
        </span>
        <nav className="flex flex-col gap-1 flex-1">
          {tabs.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)}
                    className={`text-left px-3 py-2 rounded-lg text-sm transition ${tab === t.id ? "bg-cyan-500/15 text-cyan-300" : "text-gray-400 hover:bg-white/5"}`}>
              {t.label}
            </button>
          ))}
        </nav>
        <button onClick={onExit} className="flex items-center gap-2 text-xs text-gray-500 hover:text-rose-400 transition mt-6">
          <LogOut className="w-3.5 h-3.5" /> Exit to site
        </button>
      </aside>

      {/* content */}
      <main className="flex-1 p-8 max-w-3xl">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold">{tabs.find((t) => t.id === tab)?.label}</h1>
          <button onClick={save} className="flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 hover:shadow-[0_0_15px_rgba(34,211,238,0.5)] transition">
            <Save className="w-3.5 h-3.5" /> {savedFlash ? "Saved!" : "Save Changes"}
          </button>
        </div>

        {tab === "reviews" && (
          <div className="space-y-3">
            {draft.reviews.map((r) => (
              <div key={r.id} className="rounded-xl border border-white/10 p-4 bg-white/[0.03]">
                <div className="flex justify-between mb-2">
                  <input value={r.name} onChange={(e) => updateReview(r.id, "name", e.target.value)}
                         className="bg-transparent text-sm font-semibold outline-none border-b border-transparent focus:border-cyan-400" />
                  <button onClick={() => removeReview(r.id)}><Trash2 className="w-4 h-4 text-gray-500 hover:text-rose-400" /></button>
                </div>
                <textarea value={r.text} onChange={(e) => updateReview(r.id, "text", e.target.value)}
                          className="w-full bg-black/30 rounded-lg p-2 text-xs text-gray-300 outline-none border border-white/10 focus:border-cyan-400" rows={2} />
                <input type="number" min={1} max={5} value={r.rating} onChange={(e) => updateReview(r.id, "rating", Number(e.target.value))}
                       className="mt-2 w-16 bg-black/30 rounded px-2 py-1 text-xs border border-white/10 outline-none" />
              </div>
            ))}
            <button onClick={addReview} className="flex items-center gap-1 text-xs text-cyan-300 hover:text-cyan-200"><Plus className="w-3.5 h-3.5" /> Add review</button>
          </div>
        )}

        {tab === "rates" && (
          <div className="space-y-3">
            {draft.rates.map((r) => (
              <div key={r.id} className="rounded-xl border border-white/10 p-4 bg-white/[0.03] grid grid-cols-2 gap-2">
                <input value={r.name} onChange={(e) => updateRate(r.id, "name", e.target.value)} placeholder="Service name"
                       className="bg-black/30 rounded px-2 py-1.5 text-xs border border-white/10 outline-none focus:border-cyan-400 col-span-2" />
                <input value={r.price} onChange={(e) => updateRate(r.id, "price", e.target.value)} placeholder="Price"
                       className="bg-black/30 rounded px-2 py-1.5 text-xs border border-white/10 outline-none focus:border-cyan-400" />
                <input value={r.unit} onChange={(e) => updateRate(r.id, "unit", e.target.value)} placeholder="Unit"
                       className="bg-black/30 rounded px-2 py-1.5 text-xs border border-white/10 outline-none focus:border-cyan-400" />
                <label className="col-span-2 flex items-center gap-2 text-xs text-gray-400">
                  <input type="checkbox" checked={r.popular} onChange={(e) => updateRate(r.id, "popular", e.target.checked)} />
                  Mark as most popular
                </label>
                <button onClick={() => removeRate(r.id)} className="col-span-2 flex items-center gap-1 text-xs text-gray-500 hover:text-rose-400 justify-end">
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              </div>
            ))}
            <button onClick={addRate} className="flex items-center gap-1 text-xs text-cyan-300 hover:text-cyan-200"><Plus className="w-3.5 h-3.5" /> Add service</button>
          </div>
        )}

        {tab === "social" && (
          <div className="space-y-4">
            {["whatsapp", "tiktok", "youtube"].map((key) => (
              <div key={key}>
                <label className="text-xs text-gray-400 capitalize">{key} link</label>
                <input value={draft.social[key]} onChange={(e) => setDraft((d) => ({ ...d, social: { ...d.social, [key]: e.target.value } }))}
                       className="w-full mt-1 bg-black/30 rounded px-3 py-2 text-xs border border-white/10 outline-none focus:border-cyan-400" />
              </div>
            ))}
          </div>
        )}

        {tab === "announcement" && (
          <div>
            <label className="text-xs text-gray-400">Announcement banner text</label>
            <textarea value={draft.announcement} onChange={(e) => setDraft((d) => ({ ...d, announcement: e.target.value }))}
                      className="w-full mt-1 bg-black/30 rounded-lg p-3 text-sm border border-white/10 outline-none focus:border-cyan-400" rows={3} />
          </div>
        )}
      </main>
    </div>
  );
}

function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@600;800;900&family=Inter:wght@400;500;600;700&display=swap');
      @keyframes floatUp {
        0% { transform: translateY(0); opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { transform: translateY(-100vh); opacity: 0; }
      }
      @keyframes killfeed {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
      .animate-killfeed { animation: killfeed 22s linear infinite; }
      .hero-glow::before {
        content: "";
        position: absolute;
        left: var(--mx, 50%);
        top: var(--my, 50%);
        width: 500px;
        height: 500px;
        transform: translate(-50%, -50%);
        background: radial-gradient(circle, rgba(34,211,238,0.10), transparent 65%);
        pointer-events: none;
      }
    `}</style>
  );
}
