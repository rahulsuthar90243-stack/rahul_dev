import { AnimatePresence, motion } from "framer-motion";
import React, { useEffect } from "react";
import { IoMdClose } from "react-icons/io";

const MENU_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
  { label: "Footer", href: "#footer" },
];

function OverlayMenu({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleLinkClick = (event, href) => {
    onClose();
    if (event.defaultPrevented) return;
    const target = document.querySelector(href);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92"
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute top-6 right-6 text-white text-3xl p-2 rounded-lg hover:bg-white/10 cursor-pointer transition-colors"
            aria-label="Close Menu"
          >
            <IoMdClose />
          </button>

          <ul
            className="space-y-5 sm:space-y-6 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            {MENU_ITEMS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="inline-block text-3xl sm:text-4xl text-white font-semibold hover:text-blue-400 transition-colors duration-150"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default OverlayMenu;
