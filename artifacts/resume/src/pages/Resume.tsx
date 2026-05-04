import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const instagramUrl = "https://www.instagram.com/sujayraaz45?igsh=MWZ0YzRtNzdldDNkMw==";
const facebookUrl = "https://www.facebook.com/share/18opaGxzqa/";

export default function Resume() {
  return (
    <div className="min-h-screen bg-[#080808] text-white overflow-x-hidden font-mono relative">

      {/* ── Animated Background ── */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(220,38,38,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(220,38,38,0.07)_1px,transparent_1px)] bg-[size:50px_50px]" />
        {/* Radial red glow top */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-red-700/10 rounded-full blur-[120px]" />
        {/* Corner glows */}
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-red-900/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 right-0 w-[300px] h-[300px] bg-red-800/8 rounded-full blur-[90px]" />
        {/* Scanline overlay */}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.08)_2px,rgba(0,0,0,0.08)_4px)]" />
      </div>

      {/* ── Floating Orbs ── */}
      <FloatingOrb style={{ top: "15%", left: "8%", width: 12, height: 12 }} delay={0} />
      <FloatingOrb style={{ top: "40%", right: "6%", width: 8, height: 8 }} delay={1.2} />
      <FloatingOrb style={{ top: "70%", left: "15%", width: 6, height: 6 }} delay={2.4} />
      <FloatingOrb style={{ top: "85%", right: "20%", width: 10, height: 10 }} delay={0.8} />

      <div className="relative z-10 max-w-4xl mx-auto px-6 pt-20 pb-28">

        {/* ── HERO ── */}
        <Hero />

        <div className="space-y-28 mt-28">
          <FadeSection>
            <EducationSection />
          </FadeSection>
          <FadeSection>
            <SkillsSection />
          </FadeSection>
          <FadeSection>
            <HobbiesSection />
          </FadeSection>
          <FadeSection>
            <ContactSection />
          </FadeSection>
        </div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-20 text-center text-[10px] tracking-[0.4em] text-red-900 uppercase"
        >
          &gt; SYSTEM.END_TRANSMISSION_
        </motion.p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   HERO
───────────────────────────────────────── */
function Hero() {
  return (
    <motion.header
      initial="hidden"
      animate="visible"
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }}
      className="flex flex-col items-center text-center gap-8"
    >
      {/* Profile image — centered, head visible */}
      <motion.div
        variants={{ hidden: { scale: 0.8, opacity: 0 }, visible: { scale: 1, opacity: 1 } }}
        transition={{ type: "spring", stiffness: 120, damping: 14 }}
        className="relative group"
      >
        {/* Pulsing outer ring */}
        <motion.div
          animate={{ scale: [1, 1.06, 1], opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -inset-3 rounded-full border border-red-600/60 blur-[2px]"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute -inset-6 rounded-full border border-red-800/30"
        />
        {/* Inner glow */}
        <div className="absolute inset-0 rounded-full bg-red-600/20 blur-md group-hover:bg-red-600/40 transition-all duration-500" />
        {/* Image — object-top so head is always shown */}
        <div className="relative w-52 h-52 rounded-full overflow-hidden border-[3px] border-red-600 shadow-[0_0_30px_rgba(220,38,38,0.6)]">
          <img
            src="/profile.jpg"
            alt="Sujay Raj"
            className="w-full h-full object-cover object-top scale-110"
          />
        </div>
        {/* Status dot */}
        <div className="absolute bottom-3 right-3 w-4 h-4 rounded-full bg-red-500 border-2 border-[#080808] shadow-[0_0_8px_rgba(220,38,38,0.9)]">
          <motion.div
            animate={{ scale: [1, 1.8, 1], opacity: [1, 0, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 rounded-full bg-red-500"
          />
        </div>
      </motion.div>

      {/* Name */}
      <motion.div variants={{ hidden: { y: 30, opacity: 0 }, visible: { y: 0, opacity: 1 } }}>
        <GlitchText text="SUJAY RAJ" />
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="h-[2px] w-32 mx-auto bg-gradient-to-r from-transparent via-red-600 to-transparent mt-3"
        />
      </motion.div>

      {/* Tagline */}
      <motion.p
        variants={{ hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } }}
        className="text-lg md:text-xl tracking-[0.3em] text-red-500 uppercase font-bold"
      >
        Vibe Coder &nbsp;/&nbsp; Creative Force
      </motion.p>

      {/* Bio */}
      <motion.p
        variants={{ hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } }}
        className="max-w-md text-sm text-gray-400 leading-relaxed border border-red-900/30 bg-red-950/10 px-6 py-4"
      >
        Writing code by instinct. Crafting visuals by design.
        Rejecting the conventional to build the unforgettable.
        Based in Bihar, India.
      </motion.p>

    </motion.header>
  );
}

/* ─────────────────────────────────────────
   GLITCH TEXT
───────────────────────────────────────── */
function GlitchText({ text }: { text: string }) {
  return (
    <div className="relative inline-block">
      <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-white uppercase leading-none select-none"
          style={{ textShadow: "0 0 40px rgba(220,38,38,0.4), 0 0 80px rgba(220,38,38,0.15)" }}>
        {text}
      </h1>
      {/* Glitch clone red */}
      <span
        className="absolute inset-0 text-5xl md:text-8xl font-black tracking-tighter uppercase leading-none text-red-600 opacity-0 hover:opacity-100"
        style={{
          clipPath: "polygon(0 30%, 100% 30%, 100% 50%, 0 50%)",
          transform: "translateX(-3px)",
          mixBlendMode: "screen",
          transition: "opacity 0.2s",
        }}
        aria-hidden
      >
        {text}
      </span>
    </div>
  );
}

/* ─────────────────────────────────────────
   EDUCATION
───────────────────────────────────────── */
function EducationSection() {
  const cards = [
    { title: "BCA Degree", sub: "Patliputra University", badge: "Completed", featured: true },
    { title: "Intermediate", sub: "Bihar School Examination Board", badge: "81%", featured: false },
    { title: "Matriculation", sub: "CBSE Board", badge: "63%", featured: false },
  ];
  return (
    <section>
      <SectionHeader title="Education" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {cards.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, type: "spring", stiffness: 80 }}
            whileHover={{ y: -6, boxShadow: "0 0 25px rgba(220,38,38,0.35)" }}
            className={`relative p-6 border bg-[#0f0f0f] group overflow-hidden transition-all duration-300 ${
              c.featured ? "border-red-600 shadow-[0_0_15px_rgba(220,38,38,0.3)]" : "border-gray-800 hover:border-red-700"
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-red-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            {c.featured && (
              <div className="absolute top-0 right-0 px-2 py-0.5 bg-red-700 text-[10px] tracking-widest uppercase text-white">
                Latest
              </div>
            )}
            <p className="text-xs tracking-widest text-red-500 uppercase mb-2 relative z-10">
              {c.sub}
            </p>
            <h3 className="text-xl font-bold text-white mb-4 relative z-10">{c.title}</h3>
            <span className="inline-block px-3 py-1 bg-red-950/50 text-red-400 text-sm font-bold border border-red-800 relative z-10">
              {c.badge}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   SKILLS
───────────────────────────────────────── */
function SkillsSection() {
  const programming = ["C", "C++", "HTML", "CSS", "Vibe Coding"];
  const creative = ["Graphic Editing", "Photoshop", "Poster Making", "Basic Video Editing"];
  return (
    <section>
      <SectionHeader title="Arsenal" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <SkillGroup label="Programming" items={programming} />
        <SkillGroup label="Creative" items={creative} />
      </div>
    </section>
  );
}

function SkillGroup({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <p className="text-xs tracking-[0.3em] text-red-600 uppercase mb-5 border-b border-red-900/40 pb-2">{label}</p>
      <div className="flex flex-wrap gap-3">
        {items.map((s, i) => (
          <motion.span
            key={s}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ scale: 1.08, boxShadow: "0 0 12px rgba(220,38,38,0.5)" }}
            className="px-4 py-2 border border-gray-700 bg-black text-gray-300 hover:text-white hover:border-red-600 hover:bg-red-950/30 text-sm cursor-crosshair transition-all duration-200"
          >
            {s}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   HOBBIES
───────────────────────────────────────── */
function HobbiesSection() {
  const hobbies = [
    { title: "Cricket", desc: "Strategic aggression on the field. Die-hard fan of Rohit Sharma aka The Hitman." },
    { title: "Action Cinema", desc: "Bloody, visceral, unapologetic films." },
    { title: "Coding", desc: "Building by feel and raw instinct." },
    { title: "Graphic Editing", desc: "Posters, Photoshop, visual craftsmanship." },
  ];
  return (
    <section>
      <SectionHeader title="Interests" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {hobbies.map((h, i) => (
          <motion.div
            key={h.title}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ x: 8, borderLeftColor: "#dc2626" }}
            className="p-5 border-l-2 border-gray-800 bg-[#0d0d0d] hover:bg-red-950/10 group transition-all duration-300"
          >
            <h4 className="text-base font-bold text-gray-100 group-hover:text-red-400 transition-colors uppercase tracking-wider">
              {h.title}
            </h4>
            <p className="text-xs text-gray-500 mt-1">{h.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   CONTACT / SOCIAL
───────────────────────────────────────── */
function ContactSection() {
  return (
    <section>
      <SectionHeader title="Connect" />
      <div className="flex flex-col sm:flex-row gap-4">
        <motion.a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.03, boxShadow: "0 0 24px rgba(220,38,38,0.45)" }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-3 px-6 py-4 border border-red-700 bg-red-950/20 text-red-400 hover:text-white hover:bg-red-700/30 transition-all duration-300 group"
        >
          <InstagramIcon />
          <div>
            <p className="text-[10px] tracking-widest text-gray-500 uppercase mb-0.5">Instagram</p>
            <p className="text-sm font-bold tracking-wider group-hover:text-red-300">@sujayraaz45</p>
          </div>
        </motion.a>
        <motion.a
          href={facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.03, boxShadow: "0 0 24px rgba(220,38,38,0.45)" }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-3 px-6 py-4 border border-red-700 bg-red-950/20 text-red-400 hover:text-white hover:bg-red-700/30 transition-all duration-300 group"
        >
          <FacebookIcon />
          <div>
            <p className="text-[10px] tracking-widest text-gray-500 uppercase mb-0.5">Facebook</p>
            <p className="text-sm font-bold tracking-wider group-hover:text-red-300">Sujay Raj</p>
          </div>
        </motion.a>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   HELPERS
───────────────────────────────────────── */
function SectionHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-5 mb-10">
      <div className="w-1 h-8 bg-red-600 shadow-[0_0_8px_rgba(220,38,38,0.8)]" />
      <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-white"
          style={{ textShadow: "0 0 20px rgba(220,38,38,0.2)" }}>
        {title}
      </h2>
      <div className="flex-1 h-px bg-gradient-to-r from-red-800/50 to-transparent" />
      <div className="w-2 h-2 bg-red-600 rotate-45 shadow-[0_0_6px_rgba(220,38,38,0.8)]" />
    </div>
  );
}

function FadeSection({ children }: { children: React.ReactNode }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function FloatingOrb({ style, delay }: { style: React.CSSProperties; delay: number }) {
  return (
    <motion.div
      className="fixed rounded-full bg-red-600 pointer-events-none z-0"
      style={{ ...style, opacity: 0.5, filter: "blur(1px)", boxShadow: "0 0 6px rgba(220,38,38,0.8)" }}
      animate={{ y: [0, -14, 0], opacity: [0.4, 0.8, 0.4] }}
      transition={{ duration: 4 + delay, repeat: Infinity, ease: "easeInOut", delay }}
    />
  );
}

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
