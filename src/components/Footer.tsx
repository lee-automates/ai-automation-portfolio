import type { MouseEvent } from "react";
import { site } from "../data/site";
import { DownloadIcon, EmailIcon, GitHubIcon } from "./icons";

const footerNavItems = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#tools", label: "Tools" },
];

export default function Footer() {
  const contactLinkClassName =
    "group inline-flex w-fit max-w-full items-center gap-2 rounded-lg border border-transparent px-2 py-1.5 text-sm text-slate-600 transition hover:border-slate-900/10 hover:bg-slate-900/[0.03] hover:text-cyan-700 dark:text-slate-400 dark:hover:border-white/10 dark:hover:bg-white/[0.04] dark:hover:text-cyan-300";
  const contactIconClassName =
    "flex h-4 w-4 shrink-0 items-center justify-center text-cyan-700 transition group-hover:text-cyan-700 dark:text-cyan-300 dark:group-hover:text-cyan-300";
  const contactTextClassName = "min-w-0 leading-5";
  const footerNavLinkClassName =
    "block hover:text-cyan-700 dark:hover:text-cyan-300";

  const handleFooterNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    const target = document.querySelector(href);

    if (!target) {
      return;
    }

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", href);
  };

  return (
    <footer className="border-t border-slate-900/10 px-6 py-12 dark:border-white/10">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h3 className="font-semibold text-slate-950 dark:text-white">Connect</h3>
            <div className="mt-4 flex max-w-sm flex-col gap-3">
              <a
                href={site.gmailComposeUrl}
                target="_blank"
                rel="noreferrer"
                className={contactLinkClassName}
              >
                <span className={contactIconClassName}>
                  <EmailIcon />
                </span>
                <span className={`${contactTextClassName} break-all`}>
                  {site.email}
                </span>
              </a>

              <a
                href={site.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className={contactLinkClassName}
              >
                <span className={`${contactIconClassName} text-xs font-bold`}>
                  in
                </span>
                <span className={contactTextClassName}>LinkedIn</span>
              </a>

              <a
                href={site.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className={contactLinkClassName}
              >
                <span className={contactIconClassName}>
                  <GitHubIcon className="h-3.5 w-3.5" />
                </span>
                <span className={contactTextClassName}>GitHub</span>
              </a>

              <a
                href={site.resumePath}
                download={site.resumeDownloadName}
                className={contactLinkClassName}
              >
                <span className={contactIconClassName}>
                  <DownloadIcon />
                </span>
                <span className={contactTextClassName}>Download Resume</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-slate-950 dark:text-white">Navigation</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-400">
              {footerNavItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(event) => handleFooterNavClick(event, item.href)}
                  className={footerNavLinkClassName}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-slate-900/10 pt-6 text-xs text-slate-500 md:flex-row md:items-center dark:border-white/10 dark:text-slate-500">
          <p>© 2026 Lee Automates. All rights reserved.</p>

          <p>Built with React, TypeScript, Tailwind CSS, and Vite.</p>
        </div>
      </div>
    </footer>
  );
}
