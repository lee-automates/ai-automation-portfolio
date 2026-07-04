import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";

type Theme = "light" | "dark";

type NavItem = {
  href: string;
  label: string;
  sectionId: string;
};

const themeStorageKey = "lee-automates-theme";
const TOP_NAV_THRESHOLD = 96;
const NAV_ACTIVATION_RATIO = 0.45;
const navItems: NavItem[] = [
  { href: "#about", label: "About", sectionId: "about" },
  { href: "#services", label: "Services", sectionId: "services" },
  { href: "#projects", label: "Projects", sectionId: "projects" },
  { href: "#tools", label: "Tools", sectionId: "tools" },
  { href: "#contact", label: "Contact", sectionId: "contact" },
];

function getPreferredTheme(): Theme {
  const savedTheme = window.localStorage.getItem(themeStorageKey);

  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getActiveSection(scrollPosition: number) {
  const pageBottom =
    window.innerHeight + scrollPosition >=
    document.documentElement.scrollHeight - 8;

  if (pageBottom) {
    return "contact";
  }

  if (scrollPosition <= TOP_NAV_THRESHOLD) {
    return "home";
  }

  const activationPoint =
    scrollPosition + window.innerHeight * NAV_ACTIVATION_RATIO;

  return navItems.reduce((currentSection, item) => {
    const section = document.getElementById(item.sectionId);

    if (!section) {
      return currentSection;
    }

    const sectionTop = section.getBoundingClientRect().top + scrollPosition;

    return activationPoint >= sectionTop
      ? item.sectionId
      : currentSection;
  }, "home");
}

export default function Navbar() {
  const [theme, setTheme] = useState<Theme>(getPreferredTheme);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const isReturningHomeRef = useRef(false);
  const lastScrollYRef = useRef(0);
  const isDark = theme === "dark";

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const updateNavbarState = useCallback(() => {
    const scrollPosition = window.scrollY;
    const isNearTop = scrollPosition <= TOP_NAV_THRESHOLD;
    const isScrollingDown = scrollPosition > lastScrollYRef.current + 2;

    if (isNearTop || isScrollingDown) {
      isReturningHomeRef.current = false;
    }

    setIsScrolled(
      isReturningHomeRef.current ? false : scrollPosition > TOP_NAV_THRESHOLD,
    );

    setActiveSection(
      isReturningHomeRef.current
        ? "home"
        : getActiveSection(scrollPosition),
    );

    lastScrollYRef.current = scrollPosition;
  }, []);

  useEffect(() => {
    updateNavbarState();
    window.addEventListener("scroll", updateNavbarState, { passive: true });

    return () => window.removeEventListener("scroll", updateNavbarState);
  }, [updateNavbarState]);

  const toggleTheme = () => {
    setTheme((currentTheme) => {
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      window.localStorage.setItem(themeStorageKey, nextTheme);
      return nextTheme;
    });
  };

  const scrollToSection = (href: string) => {
    const target = document.querySelector(href);

    if (!target) {
      return;
    }

    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", href);
  };

  const handleHomeClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    isReturningHomeRef.current = true;
    setIsScrolled(false);
    setActiveSection("home");
    scrollToSection("#home");
  };

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();
    scrollToSection(href);
  };

  const headerClassName = `sticky top-0 z-50 border-b transition-[padding] duration-300 ${
    isScrolled
      ? "border-transparent bg-transparent px-3 py-3 text-slate-950 sm:px-6 dark:text-white"
      : "border-b border-slate-900/10 bg-white/75 px-0 py-0 text-slate-950 backdrop-blur-md dark:border-white/10 dark:bg-slate-950/80 dark:text-white"
  }`;

  const navClassName = `mx-auto flex items-center justify-between border transition-[max-width,padding,gap,border-radius,box-shadow] duration-300 ${
    isScrolled
      ? "max-w-5xl gap-2 rounded-xl border border-slate-900/10 bg-white/90 px-4 py-2.5 shadow-lg shadow-slate-900/10 backdrop-blur-md sm:px-5 lg:px-7 dark:border-white/10 dark:bg-slate-950/90 dark:shadow-black/20"
      : "max-w-6xl gap-3 border-transparent bg-transparent px-4 py-4 shadow-none sm:px-5 lg:px-6"
  }`;

  const brandClassName = `flex min-w-0 items-center transition-[gap] duration-300 ${
    isScrolled ? "gap-2" : "gap-2 sm:gap-3"
  }`;

  const brandMarkClassName = `flex shrink-0 items-center justify-center rounded-xl text-sm font-bold transition-[width,height,font-size] duration-300 ${
    isScrolled
      ? "h-8 w-8 border border-cyan-500/30 bg-cyan-500/10 text-cyan-700 sm:h-9 sm:w-9 dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-300"
      : "h-9 w-9 border border-cyan-500/40 bg-cyan-500/10 text-cyan-700 sm:h-10 sm:w-10 sm:text-base dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-300"
  }`;

  const navLinksClassName = `hidden items-center text-xs transition-[gap] duration-300 min-[900px]:flex xl:text-sm ${
    isScrolled ? "gap-3 lg:gap-4 xl:gap-5" : "gap-4 lg:gap-6 xl:gap-8"
  } text-slate-700 dark:text-slate-300`;

  const actionGroupClassName = `flex shrink-0 items-center transition-[gap] duration-300 ${
    isScrolled ? "gap-1.5" : "gap-2"
  }`;

  const themeButtonClassName = `button-hover flex w-14 items-center justify-center rounded-full border border-slate-900/10 bg-white/70 text-center text-xs font-medium leading-none text-slate-700 transition-[padding] duration-300 hover:bg-slate-900/5 sm:text-sm dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/10 ${
    isScrolled ? "px-2.5 py-1.5" : "px-3 py-2"
  }`;

  const contactButtonClassName = `button-hover flex items-center justify-center rounded-full border border-cyan-500/50 text-center text-xs font-medium leading-none text-cyan-700 transition-[padding] duration-300 hover:bg-cyan-500/10 sm:text-sm dark:border-cyan-400/40 dark:text-cyan-300 dark:hover:bg-cyan-400/10 ${
    isScrolled ? "px-3 py-1.5" : "px-3 py-2 sm:px-4"
  }`;

  const getNavLinkClassName = (sectionId: string) => {
    const isActive = activeSection === sectionId;

    return `relative py-2 after:absolute after:bottom-0 after:left-0 after:h-px after:transition-[width] after:duration-300 ${
      isActive
        ? "text-slate-950 after:w-full after:bg-cyan-600 dark:text-white dark:after:bg-cyan-300"
        : "after:w-0 hover:text-slate-950 dark:hover:text-white"
    }`;
  };

  return (
    <header className={headerClassName}>
      <nav className={navClassName}>
        <a href="#home" onClick={handleHomeClick} className={brandClassName}>
          <div className={brandMarkClassName}>LA</div>

          <div>
            <p className="truncate text-sm font-semibold leading-none sm:text-base">
              Lee Automates
            </p>
          </div>
        </a>

        <div className={navLinksClassName}>
          {navItems.map((item) => (
            <a
              key={item.sectionId}
              href={item.href}
              onClick={(event) => handleNavClick(event, item.href)}
              className={getNavLinkClassName(item.sectionId)}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className={actionGroupClassName}>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className={themeButtonClassName}
          >
            {isDark ? "Light" : "Dark"}
          </button>

          <a
            href="#contact"
            onClick={(event) => handleNavClick(event, "#contact")}
            className={contactButtonClassName}
          >
            Get in Touch
          </a>
        </div>
      </nav>
    </header>
  );
}
