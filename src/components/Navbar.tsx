export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <a href="#home" className="flex min-w-0 items-center gap-2 sm:gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-sm font-bold text-cyan-300 sm:h-10 sm:w-10 sm:text-base">
            LA
          </div>

          <div>
            <p className="truncate text-sm font-semibold leading-none sm:text-base">
              Lee Automates
            </p>
          </div>
        </a>

        <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          <a href="#about" className="hover:text-white">
            About
          </a>
          <a href="#services" className="hover:text-white">
            Services
          </a>
          <a href="#projects" className="hover:text-white">
            Projects
          </a>
          <a href="#tools" className="hover:text-white">
            Tools
          </a>
          <a href="#contact" className="hover:text-white">
            Contact
          </a>
        </div>

        <a
          href="#contact"
          className="shrink-0 rounded-full border border-cyan-400/40 px-3 py-2 text-xs font-medium text-cyan-300 hover:bg-cyan-400/10 sm:px-4 sm:text-sm"
        >
          Get in Touch
        </a>
      </nav>
    </header>
  );
}
