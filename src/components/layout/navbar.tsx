"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowDownToLine, Menu, X } from "lucide-react";
import { useState } from "react";
import { navItems, resumePath } from "@/data/portfolio";
import { SoundToggle } from "@/components/ui/sound-toggle";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className={`site-header ${open ? "menu-open" : ""}`}>
      <a className="brand-mark" href="#top" aria-label="Mohamed Fadhil M — back to top"><span>MF</span><i /></a>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
      </nav>
      <div className="header-actions">
        <SoundToggle />
        <a className="resume-nav" href={resumePath} download="Mohamed-Fadhil-M-Resume.pdf"><ArrowDownToLine size={15} /> Resume</a>
        <button className="menu-button" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }} animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }} exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
            <p>Navigate /</p>
            {navItems.map((item, index) => <a key={item.href} href={item.href} onClick={() => setOpen(false)}><small>0{index + 1}</small>{item.label}</a>)}
            <a className="mobile-resume" href={resumePath} download="Mohamed-Fadhil-M-Resume.pdf"><ArrowDownToLine /> Download Resume</a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
