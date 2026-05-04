import React, { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";

export default function Resume() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white font-mono overflow-x-hidden">
      {/* Background Grid */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,0,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,0,0,0.1)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      </div>

      <motion.div
        className="max-w-4xl mx-auto px-6 py-24 relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Hero Section */}
        <motion.header variants={itemVariants} className="mb-24 flex flex-col md:flex-row items-center md:items-start gap-12">
          <div className="relative group">
            <div className="absolute -inset-1 bg-primary opacity-50 group-hover:opacity-100 blur transition duration-500 rounded-full"></div>
            <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-primary glow-red">
              <img
                src="/profile.jpg"
                alt="Sujay Raj"
                className="w-full h-full object-cover filter contrast-125 saturate-150"
              />
            </div>
          </div>
          
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-4">
            <motion.h1 
              className="text-6xl md:text-8xl font-bold tracking-tighter uppercase glow-red-text text-white"
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8, type: "spring" }}
            >
              Sujay Raj
            </motion.h1>
            <div className="h-1 w-24 bg-primary glow-red"></div>
            <p className="text-xl md:text-2xl text-gray-400 max-w-lg mt-4 font-bold uppercase tracking-wider">
              Vibe Coder / Creative Force
            </p>
            <p className="text-gray-500 max-w-md text-sm leading-relaxed border-l-2 border-primary pl-4">
              Writing code by instinct. Crafting visuals by design. Rejecting the conventional to build the unforgettable. Based in Bihar, India.
            </p>
          </div>
        </motion.header>

        {/* Sections */}
        <div className="space-y-32">
          
          {/* Education */}
          <motion.section variants={itemVariants}>
            <SectionHeader title="Education" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <EduCard 
                title="BCA Degree" 
                institution="Patliputra University" 
                status="Completed" 
                highlight 
              />
              <EduCard 
                title="Intermediate" 
                institution="BSEB" 
                status="81%" 
              />
              <EduCard 
                title="Matriculation" 
                institution="CBSE Board" 
                status="63%" 
              />
            </div>
          </motion.section>

          {/* Skills */}
          <motion.section variants={itemVariants}>
            <SectionHeader title="Arsenal" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-xl text-primary font-bold mb-6 uppercase tracking-widest border-b border-primary/30 pb-2">Programming</h3>
                <div className="flex flex-wrap gap-4">
                  {["C", "C++", "HTML", "CSS", "Vibe Coding"].map((skill) => (
                    <SkillBadge key={skill} name={skill} />
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xl text-primary font-bold mb-6 uppercase tracking-widest border-b border-primary/30 pb-2">Creative</h3>
                <div className="flex flex-wrap gap-4">
                  {["Graphic Editing", "Photoshop", "Poster Making", "Video Editing"].map((skill) => (
                    <SkillBadge key={skill} name={skill} />
                  ))}
                </div>
              </div>
            </div>
          </motion.section>

          {/* Hobbies */}
          <motion.section variants={itemVariants}>
            <SectionHeader title="Interests" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <HobbyCard title="Coding" desc="Building by feel and instinct." />
              <HobbyCard title="Action Movies" desc="Bloody, visceral cinema." />
              <HobbyCard title="Graphic Editing" desc="Crafting striking visuals." />
              <HobbyCard title="Cricket" desc="Strategic aggression on the field." />
            </div>
          </motion.section>
          
        </div>

        <motion.footer 
          variants={itemVariants}
          className="mt-32 pt-8 border-t border-primary/20 text-center text-gray-600 text-sm"
        >
          SYSTEM.END_TRANSMISSION
        </motion.footer>
      </motion.div>
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-6 mb-12">
      <h2 className="text-4xl font-bold uppercase tracking-tight text-white">{title}</h2>
      <div className="flex-1 h-px bg-primary/50 relative">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-primary"></div>
      </div>
    </div>
  );
}

function EduCard({ title, institution, status, highlight = false }: { title: string, institution: string, status: string, highlight?: boolean }) {
  return (
    <motion.div 
      whileHover={{ y: -5, scale: 1.02 }}
      className={`p-6 border bg-card/50 backdrop-blur-sm transition-all duration-300 relative group overflow-hidden ${
        highlight ? 'border-primary glow-red' : 'border-gray-800 hover:border-primary'
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <h3 className="text-xl font-bold text-white mb-2 relative z-10">{title}</h3>
      <p className="text-gray-400 mb-4 relative z-10">{institution}</p>
      <div className="inline-block px-3 py-1 bg-primary/20 text-primary font-bold text-sm border border-primary/30 relative z-10">
        {status}
      </div>
    </motion.div>
  );
}

function SkillBadge({ name }: { name: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="px-4 py-2 border border-gray-700 bg-black text-gray-300 hover:text-white hover:border-primary hover:bg-primary/10 transition-all cursor-crosshair glow-red hover:glow-red"
    >
      {name}
    </motion.div>
  );
}

function HobbyCard({ title, desc }: { title: string, desc: string }) {
  return (
    <motion.div 
      whileHover={{ x: 10 }}
      className="p-4 border-l-2 border-gray-800 hover:border-primary bg-black/50 transition-all group"
    >
      <h4 className="text-lg font-bold text-gray-200 group-hover:text-primary transition-colors">{title}</h4>
      <p className="text-sm text-gray-500 mt-1">{desc}</p>
    </motion.div>
  );
}
