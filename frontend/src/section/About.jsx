import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import profile from "../assets/profile.png";

function About() {
  const reduceMotion = useReducedMotion();
  const reveal = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const stats = [
    { label: "Experience", value: "3+ Months" },
    { label: "Specialty", value: "Full Stack" },
    { label: "Focus", value: "Performance & AI Automation" },
  ];

  const glows = [
    "-top-10 -left-10 w-[360px] h-[360px] opacity-2 blur-[120px]",
    "bottom-0 right-10 w-[420px] h-[420px] opacity-9 blur-[140px] delay-300",
    // "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] opacity-10 blur-[100px]"
  ];

  return (
    <section
      id="about"
      className="w-full relative bg-black text-white overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        {glows.map((c, i) => (
          <div
            key={i}
            className={`absolute rounded-full bg-gradient-to-r from-[#302b63] via-[#08a17b] to-[#109793] animate-pulse ${c}`}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl w-full mx-auto px-6 md:px-10 lg:px-12 py-16 flex flex-col gap-12">
        <motion.div
          className="flex flex-col md:flex-row items-center md:items-stretch gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: reduceMotion ? 0 : 0.11,
                delayChildren: reduceMotion ? 0 : 0.04,
              },
            },
          }}
        >
          <motion.div
            variants={reveal}
            className="relative w-[160px] h-[160px] md:w-[200px] md:h-[200px] shrink-0 rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-r from-[#302b63]/20 to-[#302b63]/20 border border-[#1cd8d2]/25"
            whileHover={reduceMotion ? undefined : { y: -5, scale: 1.025 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
          >
            <img
              src={profile}
              alt="profile"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </motion.div>

          <motion.div
            variants={reveal}
            className="flex-1 flex flex-col justify-center text-center md:text-left"
          >
            <motion.h2
              variants={reveal}
              className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#1cd8d2] via-[#01b689] to-[#04a19c]"
            >
              Rahul Suthar
            </motion.h2>

            <motion.p
              variants={reveal}
              className="mt-2 text-lg sm:text-xl text-white/90 font-semibold"
            >
              Full Stack Developer
            </motion.p>

            <motion.p
              variants={reveal}
              className="mt-4 text-gray-300 leading-relaxed text-base sm:text-lg max-w-2xl md:max-w-3xl"
            >
              I build web apps and AI automations that solve real problems and save time.
            </motion.p>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 max-w-xl">
              {stats.map((item, i) => (
                <motion.div
                  key={i}
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center"
                  variants={reveal}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { y: -4, borderColor: "rgba(28,216,210,0.35)" }
                  }
                  transition={{ type: "spring", stiffness: 280, damping: 24 }}
                >
                  <div className="text-sm text-gray-400">{item.label}</div>
                  <div className="text-base font-semibold">{item.value}</div>
                </motion.div>
              ))}
            </div>

            <motion.div
              variants={reveal}
              className="mt-6 flex flex-col sm:flex-row gap-3 sm:gap-3 justify-center sm:justify-start"
            >
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-lg bg-white text-black font-semibold px-5 py-3 hover:bg-gray-200 transition"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white px-5 py-3 hover:bg-white/20 transition"
              >
                Get in Touch
              </a>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          className="text-center md:text-left"
          initial="hidden"
          whileInView="visible"
          variants={reveal}
          viewport={{ once: true, amount: 0.3 }}
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            About Me
          </h3>
          <p className="text-gray-300 leading-relaxed text-base sm:text-lg">
            Full Stack Developer with hands-on automation experience as a
            Trainee Automation Specialist at AnantKaya. I build web applications
            with React, Node.js, Express and MongoDB, including Knowva AI, a RAG
            assistant that answers questions from uploaded documents. I also
            create n8n workflows that reduce repetitive work, and I'm seeking a
            Full Stack Developer or automation internship.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
