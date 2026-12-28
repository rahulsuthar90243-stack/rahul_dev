import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import React, { useEffect, useMemo, useRef, useState } from 'react'
import axiora from "../assets/axiora.png"
import photo3 from "../assets/photo3.png"
import img3 from "../assets/img3.jpg"
import Knowva1 from "../assets/Knowva1.png"
import axiotaMobile from "../assets/axiotaMobile.png"
import knowvaMobile from "../assets/knowvaMobile.png"

const useIsMobile = (query = "(max-width : 639px)") => {  // default query is for mobile devices with a max width of 639px
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" && window.matchMedia(query).matches
  )

  useEffect(() => {
    if(typeof window === "undefined") return;
    const mql = window.matchMedia(query);
    const handler = (e) => setIsMobile(e.matches);

    mql.addEventListener("change", handler);
    setIsMobile(mql.matches);
    return () => mql.removeEventListener("change" , handler);
  }, [query])
  return isMobile;

}

function Projects() {
  const isMobile = useIsMobile();
  const sceneRef = useRef();
  const imageRef = useRef(null);
  const [cursorMotionEnabled, setCursorMotionEnabled] = useState(false);
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(50);
  const imageX = useSpring(useMotionValue(0), { stiffness: 120, damping: 22, mass: 0.7 });
  const imageY = useSpring(useMotionValue(0), { stiffness: 120, damping: 22, mass: 0.7 });
  const rotateX = useSpring(useMotionValue(0), { stiffness: 110, damping: 20, mass: 0.7 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 110, damping: 20, mass: 0.7 });
  const spotlight = useMotionTemplate`radial-gradient(ellipse 38% 34% at ${pointerX}% ${pointerY}%, rgba(185,255,207,0.34), rgba(34,211,135,0.15) 42%, transparent 76%)`;

  useEffect(() => {
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setCursorMotionEnabled(pointerQuery.matches && !reducedMotionQuery.matches);
    update();
    pointerQuery.addEventListener("change", update);
    reducedMotionQuery.addEventListener("change", update);
    return () => {
      pointerQuery.removeEventListener("change", update);
      reducedMotionQuery.removeEventListener("change", update);
    };
  }, []);

  const handleImagePointerMove = (event) => {
    if (!cursorMotionEnabled || event.pointerType !== "mouse" || !imageRef.current) return;
    const rect = imageRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    pointerX.set(x * 100);
    pointerY.set(y * 100);
    imageX.set((x - 0.5) * -24);
    imageY.set((y - 0.5) * -18);
    rotateX.set((0.5 - y) * 7);
    rotateY.set((x - 0.5) * 9);
  };

  const resetImagePointer = () => {
    pointerX.set(50);
    pointerY.set(50);
    imageX.set(0);
    imageY.set(0);
    rotateX.set(0);
    rotateY.set(0);
  };

  const projects = useMemo(
    () => [
      {
        title: "Axiora",
        link: "https://axiora-wrxw.vercel.app/",
        bgColor: "#0b1120",
        image: isMobile ? axiotaMobile : axiora,
      },
       {
        title: "Knowva AI",
        link: "https://knowva-ai-liard.vercel.app/",
        bgColor: "#0b1120",
        image: Knowva1,
        image: isMobile ? knowvaMobile : Knowva1,
      },
       {
        title: "APIForge ",
        link: "https://github.com/rahulsuthar90243-stack/backend_application",
        bgColor: "#051d14",
        image: isMobile ? img3 : photo3
      }
    ],
    [isMobile]
  );

  const {scrollYProgress} = useScroll({
    target:sceneRef,
    offset : ["start start", "end end"]
  })

  const thresholds = projects.map((_,i) => (i+1)/projects.length)
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = thresholds.findIndex((t) => v <= t);
    const nextIndex = idx === -1 ? thresholds.length -1 : idx;

    if (nextIndex !== activeIndexRef.current) {
      activeIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);
    }
  });
  const activeProject = projects[activeIndex]

  const goToProject = (index) => {
    if (!sceneRef.current) return;
    const sectionTop = sceneRef.current.getBoundingClientRect().top + window.scrollY;
    const travelDistance = Math.max(0, sceneRef.current.offsetHeight - window.innerHeight);
    const progress = projects.length > 1 ? index / (projects.length - 1) : 0;
    window.scrollTo({
      top: sectionTop + travelDistance * progress,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  return (
    <section id='projects'
    ref={sceneRef}
    className='relative text-white'
    style={{
      height : `${100 * projects.length}svh`,
      backgroundColor : activeProject.bgColor,
      transition : "background-color 400ms ease"
    }}
    >

      <div className='sticky top-0 h-[100svh] flex flex-col items-center overflow-hidden touch-pan-y pt-5 sm:pt-6'>
        <h2 className='z-10 text-center text-base font-semibold sm:text-lg'>
          My Work
        </h2>

        <div className='relative flex min-h-0 w-full flex-1 items-center justify-center px-5 sm:px-10'>
         {projects.map((project, idx) => (
          <div key={project.title}
          className={`absolute left-1/2 top-1/2 w-full max-w-[1100px] -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${activeIndex === idx ? "z-20 opacity-100" : "z-0 opacity-0"}`}
          >

         <AnimatePresence mode="wait">
          {activeIndex === idx && (
            <motion.h3 key={project.title}
            initial = {{opacity: 0, y: -30}}
            animate = {{opacity: 1, y: 0}}
            exit = {{opacity: 0, y: 30}}
            transition = {{duration: 0.5, ease : "easeOut"}}
            className='absolute -top-14 left-0 z-20 whitespace-nowrap text-[clamp(2.5rem,7vw,5.8rem)] font-semibold italic leading-none tracking-tight text-white drop-shadow-lg sm:-top-20 sm:-left-8'
            style={{
              zIndex: 5,
            }}>
              {project.title}
            </motion.h3>
          )}
         </AnimatePresence>

         <motion.div ref={idx === activeIndex ? imageRef : null} onPointerMove={handleImagePointerMove} onPointerLeave={resetImagePointer}
          className={`group relative w-full touch-pan-y overflow-hidden rounded-md bg-black/20 shadow-[0_24px_45px_-18px_rgba(0,0,0,0.85)] sm:rounded-lg ${isMobile ? "aspect-[4/7] max-h-[72svh] max-w-[430px]" : "aspect-video"}`}
          style={{zIndex:10, perspective: 1100, rotateX: cursorMotionEnabled ? rotateX : 0, rotateY: cursorMotionEnabled ? rotateY : 0, transformStyle: "preserve-3d", transition: "box-shadow 250ms ease"}}>
          <motion.img src={project.image} alt={project.title}
          className='h-full w-full object-contain drop-shadow-2xl'
          style={{ x: imageX, y: imageY, scale: 1.025, transformOrigin: "center" }}
          
          loading="lazy"
          /> 
          <div className='pointer-events-none absolute inset-0'
          style={{
            zIndex: 11,
            background: "linear-gradient(180deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0) 40%)"
          }}>
          </div>
          {cursorMotionEnabled && <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[12] opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: spotlight }} />}
         </motion.div >
          </div>
         ))}
        </div>
        <div className={`absolute z-30 flex flex-col items-center gap-3 ${isMobile ? "bottom-4" : "bottom-8"}`}>
          <div className="flex items-center gap-2" aria-label="Choose a project">
            {projects.map((project, index) => (
              <button
                key={project.title}
                type="button"
                onClick={() => goToProject(index)}
                aria-label={`Show project ${index + 1}: ${project.title.trim()}`}
                aria-current={activeIndex === index ? "step" : undefined}
                className={`h-2.5 rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${activeIndex === index ? "w-7 bg-white" : "w-2.5 bg-white/45 hover:bg-white/75"}`}
              />
            ))}
          </div>
          <a href={activeProject?.link}
          target='_blank'
          rel='noopener noreferrer'
          className='group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#a7fff0]/70 bg-gradient-to-r from-[#1cd8d2] to-[#00bf8f] px-6 py-3 text-sm font-bold tracking-wide text-[#03140f] shadow-[0_8px_30px_rgba(0,191,143,0.24)] transition duration-200 hover:-translate-y-0.5 hover:border-white hover:from-[#75fff0] hover:to-[#42e6a4] hover:shadow-[0_12px_34px_rgba(28,216,210,0.34)] active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-7'
          aria-label={`View ${activeProject?.title.trim()} project (opens in a new tab)`}
          >
            <span>View {activeProject?.title.trim()}</span>
            <span aria-hidden="true" className="text-lg leading-none transition-transform duration-200 group-hover:translate-x-1">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Projects
