import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const instagramUrl = "https://www.instagram.com/sujayraaz45?igsh=MWZ0YzRtNzdldDNkMw==";
const facebookUrl  = "https://www.facebook.com/share/18opaGxzqa/";

/* ═══════════════════════════════════════════════
   ROOT
═══════════════════════════════════════════════ */
export default function Resume() {
  return (
    <div className="bg-[#050505] text-white font-sans overflow-x-hidden selection:bg-red-700 selection:text-white">
      <Background />
      <Navbar />
      <Hero />
      <EducationSection />
      <SkillsSection />
      <HobbiesSection />
      <ProjectsSection />
      <ConnectSection />
      <Footer />
    </div>
  );
}

/* ═══════════════════════════════════════════════
   BACKGROUND
═══════════════════════════════════════════════ */
function Background() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Subtle grid */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.3) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.3) 1px,transparent 1px)", backgroundSize: "60px 60px" }}
      />
      {/* Red radial bloom top-right */}
      <div className="absolute -top-40 right-0 w-[700px] h-[700px] rounded-full bg-red-700/10 blur-[140px]" />
      {/* Dim bloom bottom-left */}
      <div className="absolute bottom-0 -left-40 w-[500px] h-[500px] rounded-full bg-red-900/8 blur-[120px]" />
    </div>
  );
}

/* ═══════════════════════════════════════════════
   NAVBAR
═══════════════════════════════════════════════ */
function Navbar() {
  const links = ["Education", "Skills", "Interests", "Projects", "Connect"];
  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-16 h-16 border-b border-white/5 bg-[#050505]/80 backdrop-blur-md"
    >
      {/* Logo */}
      <span className="text-sm font-black tracking-[0.2em] uppercase text-red-500">SR.</span>

      {/* Nav links */}
      <ul className="hidden md:flex items-center gap-8">
        {links.map((l) => (
          <li key={l}>
            <a
              href={`#${l.toLowerCase()}`}
              className="text-xs tracking-widest uppercase text-gray-500 hover:text-white transition-colors duration-200"
            >
              {l}
            </a>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <motion.a
        href={instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.04, boxShadow: "0 0 18px rgba(220,38,38,0.45)" }}
        whileTap={{ scale: 0.97 }}
        className="text-xs tracking-widest uppercase px-5 py-2 bg-red-700 hover:bg-red-600 text-white transition-colors duration-200 font-bold"
      >
        Get in touch →
      </motion.a>
    </motion.nav>
  );
}

/* ═══════════════════════════════════════════════
   HERO
═══════════════════════════════════════════════ */
function Hero() {
  const { scrollY } = useScroll();
  const blobY = useTransform(scrollY, [0, 600], [0, 80]);

  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-16 overflow-hidden">
      {/* ── Oversized heading ── */}
      <div className="relative z-10 px-6 md:px-16 pt-10">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Pre-title */}
          <p className="text-[10px] tracking-[0.5em] uppercase text-red-500 mb-4 font-mono">
            &gt;&nbsp; Portfolio &nbsp;/&nbsp; Resume &nbsp;/&nbsp; 2025
          </p>

          {/* Massive name */}
          <h1
            className="font-black uppercase leading-none text-white select-none"
            style={{
              fontSize: "clamp(3.5rem, 15vw, 14rem)",
              letterSpacing: "-0.02em",
              textShadow: "0 0 80px rgba(220,38,38,0.18)",
            }}
          >
            SUJAY<br />
            <span className="text-transparent" style={{ WebkitTextStroke: "2px rgba(255,255,255,0.15)" }}>
              RAJ
            </span>
            <span className="text-red-600">.</span>
          </h1>
        </motion.div>

        {/* ── Stat chips row ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap gap-3 mt-8"
        >
          {[
            { label: "BCA Graduate", sub: "Patliputra University" },
            { label: "Coder", sub: "C / C++ / HTML / CSS" },
            { label: "Creative", sub: "Graphic Designing · Video Editing" },
            { label: "Hitman Fan", sub: "Rohit Sharma #45" },
          ].map((s) => (
            <motion.div
              key={s.label}
              whileHover={{ y: -3, borderColor: "rgba(220,38,38,0.6)" }}
              className="px-4 py-3 border border-white/8 bg-white/3 backdrop-blur-sm transition-all duration-300"
            >
              <p className="text-xs font-bold text-white tracking-wide">{s.label}</p>
              <p className="text-[10px] text-gray-500 mt-0.5 font-mono">{s.sub}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Bio + CTA row ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between mt-10 gap-6"
        >
          <p className="max-w-xs text-sm text-gray-500 leading-relaxed font-mono border-l-2 border-red-700/50 pl-4">
            Writing code by instinct.<br />
            Crafting visuals by design.<br />
            Based in Bihar, India.
          </p>
          <a
            href="#connect"
            className="flex items-center gap-2 text-xs tracking-widest uppercase text-gray-400 hover:text-red-400 transition-colors border-b border-gray-700 hover:border-red-600 pb-1 transition-all duration-200"
          >
            View my work
            <motion.span animate={{ x: [0, 5, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>→</motion.span>
          </a>
        </motion.div>
      </div>

      {/* ── 3-D blob ── */}
      <motion.div
        style={{ y: blobY }}
        className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none z-0 hidden md:block"
      >
        <Blob />
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="w-px h-10 bg-gradient-to-b from-red-600 to-transparent"
        />
        <span className="text-[9px] tracking-[0.4em] uppercase text-gray-600 font-mono">scroll</span>
      </motion.div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   3-D BLOB (CSS + SVG animation)
═══════════════════════════════════════════════ */
function Blob() {
  return (
    <div className="relative w-[50vw] max-w-[600px] h-[600px] flex items-center justify-center">
      {/* Rotating rings */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute inset-0 rounded-full border border-red-900/25"
          style={{ scale: 0.6 + i * 0.18 }}
          animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
          transition={{ duration: 18 + i * 6, repeat: Infinity, ease: "linear" }}
        />
      ))}
      {/* Core orb — profile photo inside */}
      <motion.div
        animate={{
          scale: [1, 1.06, 1],
          boxShadow: [
            "0 0 60px 20px rgba(220,38,38,0.2), 0 0 0 3px rgba(220,38,38,0.3)",
            "0 0 100px 40px rgba(220,38,38,0.4), 0 0 0 3px rgba(220,38,38,0.7)",
            "0 0 60px 20px rgba(220,38,38,0.2), 0 0 0 3px rgba(220,38,38,0.3)",
          ],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="w-64 h-64 rounded-full overflow-hidden relative"
        style={{ border: "2px solid rgba(220,38,38,0.5)" }}
      >
        <img
          src="/profile.jpg"
          alt="Sujay Raj"
          className="w-full h-full object-cover"
          style={{ objectPosition: "center 3%" }}
        />
        {/* Subtle red overlay tint */}
        <div className="absolute inset-0 bg-red-950/10 pointer-events-none" />
      </motion.div>
      {/* Floating satellite dots */}
      {[
        { top: "15%", left: "20%", size: 8 },
        { top: "70%", right: "15%", size: 6 },
        { bottom: "20%", left: "30%", size: 5 },
      ].map((d, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-red-600"
          style={{ ...d, width: d.size, height: d.size }}
          animate={{ y: [0, -12, 0], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.8 }}
        />
      ))}
      {/* Feature labels */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col gap-4 text-right"
      >
        {["BCA Graduate /01", "Coder /02", "Creative /03"].map((t, i) => (
          <motion.p
            key={t}
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.8 + i * 0.15 }}
            className="text-[10px] tracking-widest uppercase text-gray-600 font-mono hover:text-red-500 transition-colors cursor-default"
          >
            {t}
          </motion.p>
        ))}
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   SECTION WRAPPER
═══════════════════════════════════════════════ */
function Section({ id, children }: { id: string; children: React.ReactNode }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.section
      id={id}
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="px-6 md:px-16 py-28 border-t border-white/5"
    >
      {children}
    </motion.section>
  );
}

function SectionLabel({ index, title }: { index: string; title: string }) {
  return (
    <div className="flex items-center gap-4 mb-16">
      <span className="text-[10px] font-mono text-red-600 tracking-widest">/{index}</span>
      <h2 className="text-xs tracking-[0.4em] uppercase text-gray-400">{title}</h2>
      <div className="flex-1 h-px bg-white/5" />
    </div>
  );
}

/* ═══════════════════════════════════════════════
   EDUCATION
═══════════════════════════════════════════════ */
function EducationSection() {
  const cards = [
    { num: "01", title: "BCA Degree", sub: "Patliputra University", badge: "Completed", accent: true },
    { num: "02", title: "Intermediate", sub: "Bihar School Examination Board", badge: "81%", accent: false },
    { num: "03", title: "Matriculation", sub: "CBSE Board", badge: "63%", accent: false },
  ];
  return (
    <Section id="education">
      <SectionLabel index="01" title="Education" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5">
        {cards.map((c, i) => (
          <motion.div
            key={c.num}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ backgroundColor: "rgba(220,38,38,0.04)" }}
            className="bg-[#050505] p-8 group transition-colors duration-300 cursor-default"
          >
            <span className="text-[10px] font-mono text-red-700 tracking-widest">{c.num}</span>
            <h3 className="text-2xl font-black text-white mt-3 mb-1 group-hover:text-red-400 transition-colors">{c.title}</h3>
            <p className="text-xs text-gray-600 mb-6 font-mono">{c.sub}</p>
            <span className="inline-block px-3 py-1 text-xs font-bold tracking-widest uppercase border border-red-900/50 text-red-500 bg-red-950/20">
              {c.badge}
            </span>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ═══════════════════════════════════════════════
   SKILLS
═══════════════════════════════════════════════ */
function SkillsSection() {
  const tech = ["C", "C++", "HTML", "CSS"];
  const creative = ["Graphic Designing", "Photoshop", "Poster Making", "Video Editing"];
  return (
    <Section id="skills">
      <SectionLabel index="02" title="Skills" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <SkillCol label="Programming" items={tech} />
        <SkillCol label="Creative" items={creative} />
      </div>
    </Section>
  );
}

function SkillCol({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <p className="text-[10px] tracking-[0.4em] uppercase text-gray-600 mb-8 font-mono">{label}</p>
      <div className="flex flex-col gap-3">
        {items.map((s, i) => (
          <motion.div
            key={s}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, duration: 0.5 }}
            whileHover={{ x: 8, color: "#f87171" }}
            className="flex items-center justify-between border-b border-white/5 pb-3 group cursor-default"
          >
            <span className="text-lg font-bold text-gray-300 group-hover:text-white transition-colors">{s}</span>
            <motion.span
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.3 }}
              className="text-[10px] font-mono text-red-700"
            >
              ●
            </motion.span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   HOBBIES
═══════════════════════════════════════════════ */
function HobbiesSection() {
  const hobbies = [
    { num: "01", title: "Cricket", desc: "Strategic aggression on the field. Die-hard fan of Rohit Sharma aka The Hitman." },
    { num: "02", title: "Action Cinema", desc: "Bloody, visceral, unapologetic films." },
    { num: "03", title: "Coding", desc: "Building by feel and raw instinct." },
    { num: "04", title: "Graphic Editing", desc: "Posters, Photoshop, visual craftsmanship." },
  ];
  return (
    <Section id="interests">
      <SectionLabel index="03" title="Interests" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/5">
        {hobbies.map((h, i) => (
          <motion.div
            key={h.num}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            whileHover={{ backgroundColor: "rgba(220,38,38,0.04)" }}
            className="bg-[#050505] p-8 group cursor-default transition-colors duration-300"
          >
            <span className="text-[10px] font-mono text-red-800">{h.num}</span>
            <h3 className="text-xl font-black text-white mt-2 mb-2 group-hover:text-red-400 transition-colors">{h.title}</h3>
            <p className="text-xs text-gray-600 font-mono leading-relaxed">{h.desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ═══════════════════════════════════════════════
   PROJECTS
═══════════════════════════════════════════════ */
function ProjectsSection() {
  const [certOpen, setCertOpen] = useState(false);
  const tags = ["React Native", "Expo", "TypeScript", "Express", "AsyncStorage", "KYC Flow", "Live Bidding"];
  return (
    <Section id="projects">
      <SectionLabel index="04" title="Projects" />

      {/* BikeBoli card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="border border-white/8 bg-[#0a0a0a] overflow-hidden"
      >
        {/* Header bar */}
        <div className="flex items-center justify-between px-8 py-5 border-b border-white/6">
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-mono text-red-800">01 /PROJECT</span>
            <div className="w-px h-4 bg-white/10" />
            <span className="text-[10px] font-mono text-gray-600">Nalanda College · P.P.U. · 24 Apr 2026</span>
          </div>
          <span className="text-[10px] font-mono text-green-600/80 tracking-widest uppercase">Completed</span>
        </div>

        <div className="flex flex-col lg:flex-row">
          {/* Text side */}
          <div className="flex-1 p-8 lg:p-10">
            <h3
              className="font-black uppercase leading-none text-white mb-1"
              style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", letterSpacing: "-0.02em" }}
            >
              Bike<span className="text-red-600">Boli</span>
            </h3>
            <p className="text-xs font-mono text-gray-500 mb-6 tracking-wide">Sahi Daam Sandaar Ride</p>

            <p className="text-sm text-gray-400 leading-relaxed mb-8 max-w-prose">
              A cross-platform mobile marketplace for India's pre-owned two-wheeler market.
              Features a <span className="text-white font-semibold">structured live-bidding auction</span> engine,
              integrated <span className="text-white font-semibold">Aadhaar / PAN KYC</span> verification,
              and real-time in-app chat — eliminating price asymmetry and fraud in a $12B market.
            </p>

            {/* Tag pills */}
            <div className="flex flex-wrap gap-2 mb-8">
              {tags.map((t) => (
                <span key={t} className="text-[10px] font-mono tracking-wider uppercase px-3 py-1 border border-red-900/40 text-red-500/80 bg-red-950/20">
                  {t}
                </span>
              ))}
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-6">
              {[
                { label: "Market Size", val: "$12B+" },
                { label: "Guide", val: "Parmanand Prasad" },
                { label: "Roll No.", val: "2421440080106" },
              ].map(({ label, val }) => (
                <div key={label}>
                  <p className="text-[9px] font-mono text-gray-600 uppercase tracking-widest">{label}</p>
                  <p className="text-sm font-bold text-white mt-0.5">{val}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certificate preview side */}
          <div className="lg:w-72 p-8 lg:p-6 flex flex-col items-center justify-center gap-4 border-t lg:border-t-0 lg:border-l border-white/6">
            <p className="text-[9px] font-mono text-gray-600 uppercase tracking-widest self-start lg:self-center">Certificate</p>
            <motion.button
              onClick={() => setCertOpen(true)}
              whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(220,38,38,0.25)" }}
              whileTap={{ scale: 0.98 }}
              className="relative w-full max-w-[200px] aspect-[3/4] overflow-hidden border border-white/10 hover:border-red-700/50 transition-all duration-300 group"
            >
              <img
                src="/bikeboli-cert.png"
                alt="BikeBoli Certificate"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                <span className="text-[10px] font-mono tracking-widest uppercase text-white/80 group-hover:text-white">View →</span>
              </div>
            </motion.button>
            <p className="text-[9px] font-mono text-gray-600 text-center">Nalanda College<br />Patliputra University</p>
          </div>
        </div>

        {/* PDF Viewer panel */}
        <div className="border-t border-white/6">
          <div className="flex items-center justify-between px-8 py-4">
            <div className="flex items-center gap-3">
              <svg className="w-4 h-4 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
              </svg>
              <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Project Thesis — BikeBoli (Sahi Daam Sandaar Ride)</span>
            </div>
            <a
              href="/bikeboli-thesis.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-red-500 hover:text-red-400 transition-colors border border-red-900/40 hover:border-red-600/60 px-4 py-2 bg-red-950/10 hover:bg-red-950/30"
            >
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
              </svg>
              Open PDF
            </a>
          </div>
          <div className="w-full h-[520px] bg-[#0d0d0d]">
            <iframe
              src="/bikeboli-thesis.pdf"
              className="w-full h-full"
              title="BikeBoli Thesis PDF"
            />
          </div>
        </div>
      </motion.div>

      {/* Certificate lightbox */}
      {certOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setCertOpen(false)}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-6 cursor-pointer"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", damping: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full"
          >
            <img
              src="/bikeboli-cert.png"
              alt="BikeBoli Certificate"
              className="w-full rounded shadow-2xl border border-white/10"
            />
            <button
              onClick={() => setCertOpen(false)}
              className="absolute -top-4 -right-4 w-9 h-9 rounded-full bg-red-700 hover:bg-red-600 text-white text-sm font-bold flex items-center justify-center transition-colors"
            >
              ✕
            </button>
            <p className="text-center text-[10px] font-mono text-gray-500 mt-4 tracking-widest uppercase">Click outside to close</p>
          </motion.div>
        </motion.div>
      )}
    </Section>
  );
}

/* ═══════════════════════════════════════════════
   CONNECT
═══════════════════════════════════════════════ */
function ConnectSection() {
  return (
    <Section id="connect">
      <SectionLabel index="05" title="Connect" />
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
        <h2
          className="font-black uppercase text-white leading-none"
          style={{ fontSize: "clamp(2rem, 7vw, 6rem)", letterSpacing: "-0.02em" }}
        >
          Let's<br />
          <span className="text-red-600">Link.</span>
        </h2>
        <div className="flex flex-col gap-4">
          <SocialLink href={instagramUrl} platform="Instagram" handle="@sujayraaz45" icon={<InstagramIcon />} />
          <SocialLink href={facebookUrl}  platform="Facebook"  handle="Sujay Raj"    icon={<FacebookIcon />} />
        </div>
      </div>
    </Section>
  );
}

function SocialLink({ href, platform, handle, icon }: { href: string; platform: string; handle: string; icon: React.ReactNode }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ x: 6, borderColor: "rgba(220,38,38,0.5)" }}
      className="flex items-center gap-5 px-6 py-4 border border-white/8 bg-white/2 hover:bg-red-950/20 transition-all duration-300 group"
    >
      <span className="text-red-600 group-hover:scale-110 transition-transform">{icon}</span>
      <div>
        <p className="text-[10px] tracking-widest text-gray-600 uppercase font-mono">{platform}</p>
        <p className="text-sm font-bold text-white group-hover:text-red-400 transition-colors">{handle}</p>
      </div>
      <motion.span
        animate={{ x: [0, 5, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="ml-auto text-gray-700 group-hover:text-red-600 transition-colors"
      >→</motion.span>
    </motion.a>
  );
}

/* ═══════════════════════════════════════════════
   FOOTER
═══════════════════════════════════════════════ */
function Footer() {
  return (
    <footer className="px-6 md:px-16 py-8 border-t border-white/5 flex items-center justify-between">
      <span className="text-xs font-mono text-red-700 tracking-widest">SR.</span>
      <p className="text-[10px] font-mono tracking-widest uppercase text-gray-700">
        &gt; end_transmission_
      </p>
      <p className="text-[10px] font-mono text-gray-800">2025</p>
    </footer>
  );
}

/* ═══════════════════════════════════════════════
   ICONS
═══════════════════════════════════════════════ */
function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}
function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
