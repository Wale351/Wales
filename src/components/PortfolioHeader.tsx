import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { nav } from "@/data/site";

export function PortfolioHeader() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "light") {
      root.classList.remove("dark");
      root.classList.add("light");
    } else {
      root.classList.remove("light");
      root.classList.add("dark");
    }
  }, [theme]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-10 py-4 sm:py-6">
        {/* Hamburger */}
        <div className="relative">
          <button
            aria-label="Open navigation"
            className="group flex h-10 w-10 items-center justify-center text-foreground"
            onClick={() => setOpen((v) => !v)}
          >
            <div className="space-y-1.5">
              <motion.span
                className="block h-[1.5px] w-6 bg-foreground origin-center"
                animate={open ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="block h-[1.5px] w-6 bg-foreground"
                animate={open ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.15 }}
              />
              <motion.span
                className="block h-[1.5px] w-6 bg-foreground origin-center"
                animate={open ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
              />
            </div>
          </button>
          <AnimatePresence>
            {open && (
              <motion.nav
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="absolute left-0 mt-3 w-[min(11rem,calc(100vw-2rem))] rounded-xl border border-border bg-background/95 backdrop-blur-md overflow-hidden"
              >
                <ul className="py-2">
                  {nav.map((link, i) => (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04, duration: 0.2 }}
                    >
                      <a
                        href={link.href}
                        className="block px-5 py-2.5 text-sm text-text-secondary hover:text-foreground transition-colors"
                        onClick={() => setOpen(false)}
                      >
                        {link.label}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>

        {/* Center W — fancy fill animation */}
        <motion.span
          className="font-heading text-2xl font-bold relative"
          style={{
            background: "linear-gradient(135deg, hsl(var(--accent)), hsl(var(--foreground)))",
            backgroundSize: "200% 200%",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
          }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        >
          W
        </motion.span>

        {/* Theme toggle — sliding pill */}
        <button
          aria-label="Toggle theme"
          className="relative flex h-8 w-12 items-center rounded-full border border-border bg-surface transition-colors"
          onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
        >
          <motion.span
            className="absolute h-5 w-5 rounded-full bg-foreground"
            animate={{ x: theme === "dark" ? 3 : 23 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          />
        </button>
      </div>
    </header>
  );
}
