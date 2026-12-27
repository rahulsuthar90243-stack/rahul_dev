import OverlayMenu from "./OverlayMenu";
import React, { useState, useRef, useEffect } from "react";
import Logo3 from "../assets/Logo3.png";
import { FiMenu } from "react-icons/fi";
import { motion } from "framer-motion";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);

  const lastScrollY = useRef(typeof window !== "undefined" ? window.scrollY : 0);
  const timerId = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 10) {
        if (timerId.current) clearTimeout(timerId.current);
        setVisible(true);
      } else if (currentScrollY > lastScrollY.current) {
        if (timerId.current) clearTimeout(timerId.current);
        setVisible(false);
      } else if (currentScrollY < lastScrollY.current) {
        setVisible(true);
        if (timerId.current) clearTimeout(timerId.current);
        timerId.current = setTimeout(() => setVisible(false), 3000);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timerId.current) clearTimeout(timerId.current);
    };
  }, []);

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 w-full flex items-center justify-between px-6 py-4 z-50"
        initial={{ opacity: 0, y: -20 }}
        animate={{
          opacity: visible ? 1 : 0,
          y: visible ? 0 : -100,
        }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        style={{ pointerEvents: visible ? "auto" : "none" }}
      >
        <a href="#home" className="flex items-center gap-2 shrink-0">
          <img src={Logo3} alt="logo" className="w-10 h-10 sm:w-12 sm:h-12" />
          <span className="text-2xl sm:text-3xl font-bold text-white hidden sm:inline">
            Rahul
          </span>
        </a>

        <div className="lg:absolute lg:left-1/2 lg:-translate-x-1/2">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open Menu"
            aria-expanded={menuOpen}
            className="text-white text-3xl p-2 rounded-lg hover:bg-white/10 focus:outline-none cursor-pointer transition-colors"
          >
            <FiMenu />
          </button>
        </div>

        <div className="hidden lg:block">
          <a
            href="#contact"
            className="bg-gradient-to-r from-pink-500 to-blue-500 text-white px-5 py-2 rounded-full font-medium shadow-lg hover:opacity-90 transition-opacity duration-300"
          >
            Reach Out
          </a>
        </div>
      </motion.nav>

      <OverlayMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

export default Navbar;
