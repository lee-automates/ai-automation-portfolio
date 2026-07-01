import { useEffect, useState } from "react";

const services = [
  {
    icon: "↳",
    title: "Intake & Routing Systems",
    description:
      "For emails, forms, leads, appointments, and invoice requests that need to be classified, organized, and routed to the right place.",
  },
  {
    icon: "✦",
    title: "AI Draft & Summary Workflows",
    description:
      "AI-assisted workflows that prepare draft replies, summaries, pre-call notes, review notes, and structured outputs for human review.",
  },
  {
    icon: "▣",
    title: "CRM & Task Automation",
    description:
      "Systems that turn incoming requests into HubSpot records, Airtable records, ClickUp tasks, Slack alerts, and review-ready work items.",
  },
  {
    icon: "✓",
    title: "Review-First Operations Systems",
    description:
      "Automation workflows where AI prepares the work, but a human still reviews decisions, approvals, client replies, and edge cases.",
  },
];

const projects = [
  {
    id: "email-intake",
    caseNo: "01",
    title: "AI Email Intake Pipeline",
    type: "Inbox Classification + Draft Reply System",
    status: "Portfolio Build",
    pdf: "/case-studies/ai-email-intake-pipeline.pdf",
    workflowImages: [
      "/workflow-images/ai-email-main-zap.png",
      "/workflow-images/ai-email-status-tracker-zap.png",
      "/workflow-images/ai-email-completion-tracker-zap.png",
    ],
    overview:
      "Classifies incoming emails, applies Gmail labels, prepares draft replies, and logs review-ready records for the owner.",
    proof:
      "Validated with lead inquiries, support messages, payment questions, newsletters, and no-reply emails.",
    tools: ["Gmail", "Zapier", "AI by Zapier", "Google Sheets"],
    workflow: [
      "Email received",
      "AI classifies message",
      "Gmail label applied",
      "Draft reply created",
      "Inquiry logged",
    ],
    problem:
      "Business inboxes can quickly become messy when leads, support requests, billing questions, newsletters, and unrelated messages all arrive in the same place.",
    built:
      "I built a review-first email intake workflow that classifies messages, applies route labels, creates safe Gmail drafts, and logs key details so the owner can review before responding.",
    result:
      "The system reduces manual sorting and gives the owner a clearer review queue without auto-sending messages or making final decisions.",
  },
  {
    id: "lead-intake",
    caseNo: "02",
    title: "AI Lead Intake Pipeline",
    type: "Lead Qualification + CRM Routing",
    status: "Portfolio Build",
    pdf: "/case-studies/ai-lead-intake-pipeline.pdf",
    workflowImages: ["/workflow-images/ai-lead-main-zap.png"],
    overview:
      "Turns form submissions into qualified CRM records, Gmail follow-up drafts, and Slack review alerts.",
    proof: "Validated with Hot, Warm, Cold, and Spam lead routing tests.",
    tools: ["Tally", "Zapier", "HubSpot", "Gmail", "Slack"],
    workflow: [
      "Form submitted",
      "AI qualifies lead",
      "HubSpot record created",
      "Draft follow-up prepared",
      "Slack alert sent",
    ],
    problem:
      "New form leads often need manual review, scoring, CRM entry, follow-up drafting, and team notification before anyone can take action.",
    built:
      "I built a lead intake workflow that reads form details, classifies the lead, creates CRM records, prepares a Gmail draft, and alerts the owner for review.",
    result:
      "The system creates a cleaner lead review process while keeping human approval in place before any follow-up is sent.",
  },
  {
    id: "appointment-prep",
    caseNo: "03",
    title: "AI Appointment Prep System",
    type: "Booking Context + Pre-Call Prep",
    status: "Portfolio Build",
    pdf: "/case-studies/ai-appointment-prep-system.pdf",
    workflowImages: ["/workflow-images/ai-appointment-main-zap.png"],
    overview:
      "Turns booked consultations into prep summaries, pre-call questions, Gmail drafts, Airtable records, and owner alerts.",
    proof:
      "Validated with website, coaching, fitness, and blank optional-answer booking scenarios.",
    tools: [
      "Calendly",
      "Google Calendar",
      "Zapier",
      "Gmail",
      "Airtable",
      "Telegram",
    ],
    workflow: [
      "Booking created",
      "Calendar event detected",
      "AI prepares summary",
      "Draft email created",
      "Owner alert sent",
    ],
    problem:
      "Consultation bookings often contain useful client details, but owners still need to manually review answers, prepare questions, and organize call context.",
    built:
      "I built an appointment prep workflow that turns booking details into an owner-facing summary, pre-call questions, Gmail draft, Airtable record, and Telegram alert.",
    result:
      "The system helps the owner enter calls with clearer context while avoiding automatic promises, pricing, or decisions.",
  },
  {
    id: "invoice-review",
    caseNo: "04",
    title: "AI Invoice Review System",
    type: "Invoice Intake + Review Task Routing",
    status: "Portfolio Build",
    pdf: "/case-studies/ai-invoice-review-system.pdf",
    workflowImages: [
      "/workflow-images/ai-invoice-intake-router-zap.png",
      "/workflow-images/ai-invoice-email-body-processor-zap.png",
      "/workflow-images/ai-invoice-pdf-attachment-processor-zap.png",
      "/workflow-images/ai-invoice-link-portal-processor-zap.png",
      "/workflow-images/ai-invoice-unknown-source-processor-zap.png",
    ],
    overview:
      "Classifies invoice emails, routes clear PDFs, creates review records, prepares ClickUp tasks, and sends Slack alerts.",
    proof:
      "Validated with email-body invoices, portal invoices, one-PDF invoices, multiple-PDF cases, and rejected non-invoice emails.",
    tools: ["Gmail", "Zapier", "PDF.co", "Airtable", "ClickUp", "Slack"],
    workflow: [
      "Invoice email received",
      "Source classified",
      "Record created",
      "Review task created",
      "Slack alert sent",
    ],
    problem:
      "Invoices can arrive as email text, PDF attachments, portal links, unclear files, or unrelated messages, which makes manual review slow and error-prone.",
    built:
      "I built an invoice review routing system that classifies invoice sources, stores clear review records, creates ClickUp tasks, parses one clear PDF when safe, and alerts reviewers.",
    result:
      "The system prepares invoice review work without approving payments, choosing unclear files, scraping portals, or replacing human approval.",
  },
];

const tools = [
  "Zapier",
  "AI by Zapier",
  "Gmail",
  "HubSpot",
  "Airtable",
  "ClickUp",
  "Slack",
  "Calendly",
  "Google Calendar",
  "Google Sheets",
  "Google Drive",
  "PDF.co",
  "Tally",
  "Telegram",
  "Canva",
  "Fathom",
  "ZeroBounce",
  "NeverBounce",
];

type WorkflowPreviewProps = {
  title: string;
  images?: string[];
  compact?: boolean;
  modal?: boolean;
  onImageClick?: (image: string, index: number) => void;
};

type ImageLightboxState = {
  images: string[];
  title: string;
  index: number;
} | null;

function WorkflowPreview({
  title,
  images = [],
  compact = false,
  modal = false,
  onImageClick,
}: WorkflowPreviewProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setActiveIndex(0);
    }, 0);

    return () => window.clearTimeout(timeout);
  }, [images.length]);

  useEffect(() => {
    if (!isHovering || images.length <= 1) return;

    let intervalId: number | undefined;

    const timeoutId = window.setTimeout(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % images.length);

      intervalId = window.setInterval(() => {
        setActiveIndex((currentIndex) => (currentIndex + 1) % images.length);
      }, 2500);
    }, 900);

    return () => {
      window.clearTimeout(timeoutId);

      if (intervalId) {
        window.clearInterval(intervalId);
      }
    };
  }, [images.length, isHovering]);

  const handleMouseLeave = () => {
    setIsHovering(false);
    setActiveIndex(0);
  };

  const activeImage = images[activeIndex];
  const canOpenImage = Boolean(activeImage && onImageClick);

  const handleOpenImage = () => {
    if (!activeImage || !onImageClick) return;
    onImageClick(activeImage, activeIndex);
  };

  return (
    <div
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={handleMouseLeave}
      onClick={canOpenImage ? handleOpenImage : undefined}
      onKeyDown={(event) => {
        if (!canOpenImage) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleOpenImage();
        }
      }}
      role={canOpenImage ? "button" : undefined}
      tabIndex={canOpenImage ? 0 : undefined}
      aria-label={canOpenImage ? `Open larger ${title} workflow image` : undefined}
      className={`relative flex ${
        compact
          ? "h-28 sm:h-32 xl:h-36"
          : modal
            ? "h-40 sm:h-48 lg:h-40 xl:h-56"
            : "h-72 md:h-[420px] 2xl:h-[520px]"
      } items-center justify-center overflow-hidden rounded-2xl border border-dashed border-white/15 bg-slate-900/70 text-center text-sm text-slate-500 ${canOpenImage ? "cursor-zoom-in" : ""}`}
    >
      {images.length > 0 ? (
        <>
          {images.map((image, index) => (
            <img
              key={image}
              src={image}
              alt={`${title} workflow ${index + 1}`}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 sm:object-contain ${
                index === activeIndex ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}

        </>
      ) : (
        <div>
          <p>Workflow Image Placeholder</p>
          <p className="mt-1 text-xs">Add image paths in the project data</p>
        </div>
      )}
    </div>
  );
}

function App() {
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[number] | null
  >(null);
  const [imageLightbox, setImageLightbox] = useState<ImageLightboxState>(null);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (imageLightbox) {
          setImageLightbox(null);
          return;
        }

        setSelectedProject(null);
        return;
      }

      if (!imageLightbox) return;

      if (event.key === "ArrowRight") {
        setImageLightbox((currentLightbox) => {
          if (!currentLightbox || currentLightbox.images.length <= 1) {
            return currentLightbox;
          }

          return {
            ...currentLightbox,
            index: (currentLightbox.index + 1) % currentLightbox.images.length,
          };
        });
      }

      if (event.key === "ArrowLeft") {
        setImageLightbox((currentLightbox) => {
          if (!currentLightbox || currentLightbox.images.length <= 1) {
            return currentLightbox;
          }

          return {
            ...currentLightbox,
            index:
              (currentLightbox.index - 1 + currentLightbox.images.length) %
              currentLightbox.images.length,
          };
        });
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject, imageLightbox]);

  const showPreviousLightboxImage = () => {
    setImageLightbox((currentLightbox) => {
      if (!currentLightbox || currentLightbox.images.length <= 1) {
        return currentLightbox;
      }

      return {
        ...currentLightbox,
        index:
          (currentLightbox.index - 1 + currentLightbox.images.length) %
          currentLightbox.images.length,
      };
    });
  };

  const showNextLightboxImage = () => {
    setImageLightbox((currentLightbox) => {
      if (!currentLightbox || currentLightbox.images.length <= 1) {
        return currentLightbox;
      }

      return {
        ...currentLightbox,
        index: (currentLightbox.index + 1) % currentLightbox.images.length,
      };
    });
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <a href="#home" className="flex min-w-0 items-center gap-2 sm:gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-sm font-bold text-cyan-300 sm:h-10 sm:w-10 sm:text-base">
              LA
            </div>

            <div>
              <p className="truncate text-sm font-semibold leading-none sm:text-base">Lee Automates</p>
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

      {/* Hero Section */}
      <section
        id="home"
        className="mx-auto flex min-h-[calc(100vh-73px)] max-w-5xl flex-col items-center justify-center px-6 py-24 text-center"
      >
        <div className="mb-6 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
          Available for automation projects
        </div>

        <h1 className="max-w-4xl text-4xl font-bold tracking-tight md:text-6xl">
          Hi, I’m Lee — I build{" "}
          <span className="text-cyan-300">AI automation systems</span> for
          service businesses.
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
          I create review-first workflows that help teams organize leads, draft
          client replies, prepare appointments, and route invoice review tasks
          using tools like Zapier, Gmail, HubSpot, Airtable, ClickUp, Slack, and
          AI.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#contact"
            className="rounded-full bg-cyan-300 px-6 py-3 font-semibold text-slate-950 hover:bg-cyan-200"
          >
            Get in Touch
          </a>

          <a
            href="/Lee-Robin-Plegaria-CV.pdf"
            download="Lee-Robin-Plegaria-CV.pdf"
            className="rounded-full border border-white/15 px-6 py-3 font-semibold text-white hover:bg-white/10"
          >
            Download CV
          </a>

          <a
            href="https://www.linkedin.com/in/leeplegaria/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-sm font-bold text-white hover:bg-white/10"
          >
            in
          </a>

          <a
            href="https://github.com/lee-automates"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-white hover:bg-white/10"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-5 w-5 fill-current"
            >
              <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.22-3.37-1.22-.45-1.19-1.11-1.51-1.11-1.51-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.93.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.32 9.32 0 0 1 12 6.98c.85 0 1.71.12 2.51.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.38-.01 2.49-.01 2.82 0 .27.18.6.69.49A10.15 10.15 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
            </svg>
          </a>
        </div>
      </section>

      {/* About Me Section */}
      <section
        id="about"
        className="mx-auto grid max-w-6xl scroll-mt-24 grid-cols-1 gap-8 px-6 py-24 md:grid-cols-[0.9fr_1.1fr] md:gap-12"
      >
        <div className="order-1 md:col-start-2 md:row-start-1">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
            About Me
          </p>

          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            Building practical automation systems, not generic demos.
          </h2>

          <div className="mt-8 space-y-5 text-lg leading-8 text-slate-300">
            <p>
              I’m Lee, a BSIT graduate building a portfolio around practical AI
              automation systems for service businesses.
            </p>

            <p>
              My focus is on review-first workflows that reduce repetitive admin
              work while keeping important decisions under human review. I’ve
              built systems for email intake, lead qualification, appointment
              preparation, and invoice review.
            </p>

            <p>
              I’m not positioning myself as a fullstack developer. My work is
              focused on understanding business workflows, designing safe
              automation logic, testing edge cases, and documenting systems
              clearly.
            </p>
          </div>
        </div>

        <div className="order-2 flex justify-center md:col-start-1 md:row-span-3 md:row-start-1 md:items-center md:justify-start">
          <div className="relative h-[300px] w-full max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] sm:h-[360px] md:h-[420px]" />
        </div>

        <div className="order-3 grid grid-cols-1 gap-4 sm:grid-cols-2 md:col-start-2 md:row-start-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <p className="text-sm uppercase tracking-widest text-cyan-300">
              Location
            </p>
            <p className="mt-2 font-semibold">Philippines / Remote</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <p className="text-sm uppercase tracking-widest text-cyan-300">
              Focus
            </p>
            <p className="mt-2 font-semibold">AI Automation Systems</p>
          </div>
        </div>

        <div className="order-4 md:col-start-2 md:row-start-3">
          <a
            href="#projects"
            className="inline-flex rounded-full bg-cyan-300 px-6 py-3 font-semibold text-slate-950 hover:bg-cyan-200"
          >
            View My Work
          </a>
        </div>
      </section>

      {/* What I Build / Services Section */}
      <section
        id="services"
        className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24"
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
            What I Build
          </p>

          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            Review-first automation systems for real business workflows.
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            I focus on automation systems that reduce repetitive admin work
            while keeping important decisions under human control.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 transition hover:border-cyan-400/40 hover:bg-cyan-400/[0.04]"
            >
              <div className="flex flex-col gap-6 sm:flex-row">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-2xl font-bold text-cyan-300">
                  {service.icon}
                </div>

                <div>
                  <h3 className="text-xl font-bold">{service.title}</h3>
                  <p className="mt-4 leading-7 text-slate-300">
                    {service.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Featured Automation Projects Section */}
      <section
        id="projects"
        className="mx-auto max-w-7xl 2xl:max-w-[1600px] scroll-mt-24 px-6 py-20 xl:py-24"
      >
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-300 xl:text-sm">
            Featured Automation Projects
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl xl:text-5xl">
            Portfolio systems built around real workflow problems.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 justify-items-center gap-5 md:grid-cols-2 xl:mt-12 xl:grid-cols-4 xl:justify-items-stretch xl:gap-6">
          {projects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
              className="group flex h-full w-full max-w-[360px] flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-4 text-left transition hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-cyan-400/[0.04] xl:max-w-none xl:p-5"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs text-slate-300">
                  Case {project.caseNo}
                </span>

                <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300">
                  {project.status}
                </span>
              </div>

              <div className="mt-4 xl:mt-5">
                <WorkflowPreview
                  title={project.title}
                  images={project.workflowImages}
                  compact
                />
              </div>

              <h3 className="mt-4 text-lg font-bold xl:mt-5 xl:text-xl">{project.title}</h3>

              <p className="mt-2 text-xs text-cyan-300 xl:text-sm">{project.type}</p>

              <p className="mt-3 text-sm leading-6 text-slate-300 xl:mt-4 xl:text-base xl:leading-7">
                {project.overview}
              </p>

              <div className="mt-4 border-t border-white/10 pt-4 xl:mt-5">
                <p className="text-sm font-medium text-cyan-300">
                  Proof highlight
                </p>
                <p className="mt-2 text-xs leading-5 text-slate-400 xl:text-sm xl:leading-6">
                  {project.proof}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 xl:mt-5">
                {project.tools.slice(0, 4).map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-slate-300 xl:px-3"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <p className="mt-5 text-sm font-semibold text-cyan-300 xl:mt-6">
                View case study →
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Tools Section */}
      <section id="tools" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
            Tools & Platforms
          </p>

          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            Tools I Work With
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            A focused set of automation, CRM, communication, scheduling,
            document, validation, and visual tools I’ve used, tested, or worked
            with while building my automation portfolio systems.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {tools.map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-slate-300 transition hover:border-cyan-400/40 hover:bg-cyan-400/[0.06] hover:text-white"
            >
              {tool}
            </span>
          ))}
        </div>
      </section>

      {/* Contact / CTA Section */}
      <section id="contact" className="scroll-mt-24 px-6 py-24 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
            Contact
          </p>

          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            Have a workflow you want to organize?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            I’m open to automation projects where the goal is to reduce
            repetitive admin work, prepare review-ready outputs, and keep
            important decisions under human control.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=plegarialeerobin@gmail.com&su=Automation%20Project%20Inquiry"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-cyan-300 px-6 py-3 font-semibold text-slate-950 hover:bg-cyan-200"
            >
              Email Me
            </a>

            <a
              href="https://github.com/lee-automates"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/15 px-6 py-3 font-semibold text-white hover:bg-white/10"
            >
              View GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer Contact Layout */}
      <footer className="border-t border-white/10 px-6 py-12">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h3 className="font-semibold text-white">Connect</h3>
              <div className="mt-4 flex max-w-sm flex-col gap-3">
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=plegarialeerobin@gmail.com&su=Automation%20Project%20Inquiry"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex w-fit items-center gap-3 text-sm text-slate-300 hover:text-cyan-300"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-cyan-300 transition group-hover:border-cyan-400/40 group-hover:bg-cyan-400/[0.08]">
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="h-4 w-4 fill-current"
                    >
                      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
                    </svg>
                  </span>
                  <span className="break-all">plegarialeerobin@gmail.com</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/leeplegaria/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="group flex w-fit items-center gap-3 text-sm text-slate-300 hover:text-cyan-300"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-sm font-bold text-cyan-300 transition group-hover:border-cyan-400/40 group-hover:bg-cyan-400/[0.08]">
                    in
                  </span>
                  <span>LinkedIn</span>
                </a>

                <a
                  href="https://github.com/lee-automates"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="group flex w-fit items-center gap-3 text-sm text-slate-300 hover:text-cyan-300"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-cyan-300 transition group-hover:border-cyan-400/40 group-hover:bg-cyan-400/[0.08]">
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="h-4 w-4 fill-current"
                    >
                      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.22-3.37-1.22-.45-1.19-1.11-1.51-1.11-1.51-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.93.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.32 9.32 0 0 1 12 6.98c.85 0 1.71.12 2.51.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.38-.01 2.49-.01 2.82 0 .27.18.6.69.49A10.15 10.15 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
                    </svg>
                  </span>
                  <span>GitHub</span>
                </a>

                <a
                  href="/Lee-Robin-Plegaria-CV.pdf"
                  download="Lee-Robin-Plegaria-CV.pdf"
                  className="group flex w-fit items-center gap-3 text-sm text-slate-300 hover:text-cyan-300"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-cyan-300 transition group-hover:border-cyan-400/40 group-hover:bg-cyan-400/[0.08]">
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="h-4 w-4 fill-current"
                    >
                      <path d="M12 16.5 6.75 11.25l1.4-1.4L11 12.68V3h2v9.68l2.85-2.83 1.4 1.4L12 16.5ZM5 21c-.55 0-1.02-.2-1.41-.59A1.92 1.92 0 0 1 3 19v-3h2v3h14v-3h2v3c0 .55-.2 1.02-.59 1.41A1.92 1.92 0 0 1 19 21H5Z" />
                    </svg>
                  </span>
                  <span>Download CV</span>
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-white">Navigation</h3>
              <div className="mt-4 space-y-3 text-sm text-slate-400">
                <a href="#about" className="block hover:text-cyan-300">
                  About
                </a>
                <a href="#services" className="block hover:text-cyan-300">
                  Services
                </a>
                <a href="#projects" className="block hover:text-cyan-300">
                  Projects
                </a>
                <a href="#tools" className="block hover:text-cyan-300">
                  Tools
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 md:flex-row md:items-center">
            <p>© 2026 Lee Automates. All rights reserved.</p>

            <p>Built with React, TypeScript, Tailwind CSS, and Vite.</p>
          </div>
        </div>
      </footer>

      {/* Case Study Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-6 xl:py-8">
          <button
            type="button"
            aria-label="Close case study"
            onClick={() => {
              setImageLightbox(null);
              setSelectedProject(null);
            }}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
          />

          <article className="relative z-10 max-h-[90vh] w-full max-w-6xl overflow-y-auto rounded-3xl border border-cyan-400/20 bg-slate-950 shadow-2xl lg:w-[88vw] xl:w-full 2xl:max-w-[1500px]">
            <button
              type="button"
              aria-label="Close case study"
              onClick={() => {
                setImageLightbox(null);
                setSelectedProject(null);
              }}
              className="absolute right-4 top-4 z-20 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-slate-950/80 text-xl text-slate-300 hover:bg-white/10 hover:text-white xl:right-5 xl:top-5 xl:h-10 xl:w-10 xl:text-2xl"
            >
              ×
            </button>

            <div className="grid gap-0 lg:grid-cols-[35%_65%]">
              <aside className="border-b border-white/10 p-5 md:p-5 lg:border-b-0 lg:border-r lg:border-white/10 xl:p-8">
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-300 xl:text-sm">
                  Case // {selectedProject.caseNo}
                </p>

                <h3 className="mt-3 max-w-md text-xl font-bold leading-tight lg:text-2xl xl:mt-5 xl:text-4xl">
                  {selectedProject.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-400 xl:mt-3 xl:text-base">{selectedProject.type}</p>

                <div className="mt-3 flex flex-wrap gap-2 xl:mt-6">
                  <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300">
                    {selectedProject.status}
                  </span>
                  {selectedProject.tools.slice(0, 3).map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-slate-300 xl:px-3"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="mt-5 xl:mt-8">
                  <WorkflowPreview
                    title={selectedProject.title}
                    images={selectedProject.workflowImages}
                    modal
                    onImageClick={(_image, index) =>
                      setImageLightbox({
                        images: selectedProject.workflowImages,
                        title: selectedProject.title,
                        index,
                      })
                    }
                  />
                </div>

                <div className="mt-4 space-y-2 xl:mt-6 xl:space-y-3">
                  {selectedProject.workflow.map((step, index) => (
                    <div
                      key={step}
                      className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] p-2 xl:gap-3 xl:p-3"
                    >
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cyan-300 text-xs font-bold text-slate-950 xl:h-8 xl:w-8 xl:text-sm">
                        {index + 1}
                      </div>
                      <p className="text-xs text-slate-300 xl:text-sm">{step}</p>
                    </div>
                  ))}
                </div>
              </aside>

              <section className="p-5 md:p-5 lg:p-6 xl:p-12">
                <div className="max-w-5xl">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-cyan-300 xl:text-sm">
                      The Problem
                    </p>
                    <p className="mt-3 text-sm leading-6 text-slate-300 xl:mt-4 xl:text-lg xl:leading-8">
                      {selectedProject.problem}
                    </p>
                  </div>

                  <div className="mt-6 xl:mt-10">
                    <p className="text-xs uppercase tracking-[0.25em] text-cyan-300 xl:text-sm">
                      What I Built
                    </p>
                    <p className="mt-3 text-sm leading-6 text-slate-300 xl:mt-4 xl:text-lg xl:leading-8">
                      {selectedProject.built}
                    </p>
                  </div>

                  <div className="mt-6 border-l border-cyan-300 bg-white/[0.03] p-4 xl:mt-10 xl:p-6">
                    <p className="text-xs uppercase tracking-[0.25em] text-cyan-300 xl:text-sm">
                      Result / Proof
                    </p>
                    <p className="mt-3 text-sm leading-6 text-slate-300 xl:mt-4 xl:text-lg xl:leading-8">
                      {selectedProject.result}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3 xl:mt-10 xl:gap-4">
                    <a
                      href={selectedProject.pdf}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-cyan-300 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-200 xl:px-6 xl:py-3 xl:text-base"
                    >
                      View Visual PDF
                    </a>

                    <a
                      href="#contact"
                      onClick={() => {
                        setImageLightbox(null);
                        setSelectedProject(null);
                      }}
                      className="rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10 xl:px-6 xl:py-3 xl:text-base"
                    >
                      Ask About This System
                    </a>
                  </div>
                </div>
              </section>
            </div>
          </article>
        </div>
      )}

      {/* Workflow Image Lightbox */}
      {imageLightbox && (
        <div className="fixed inset-0 z-[140] flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close enlarged workflow image"
            onClick={() => setImageLightbox(null)}
            className="absolute inset-0 bg-slate-950/90 backdrop-blur-md"
          />

          <div className="relative z-10 flex max-h-[92vh] w-full max-w-[92vw] flex-col items-center gap-4">
            <button
              type="button"
              aria-label="Close enlarged workflow image"
              onClick={() => setImageLightbox(null)}
              className="absolute -right-2 -top-2 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-slate-950/90 text-2xl text-slate-300 shadow-xl hover:bg-white/10 hover:text-white sm:-right-4 sm:-top-4"
            >
              ×
            </button>

            {imageLightbox.images.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Show previous workflow image"
                  onClick={showPreviousLightboxImage}
                  className="absolute left-0 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-slate-950/80 text-3xl text-slate-200 shadow-xl hover:bg-cyan-300 hover:text-slate-950 sm:left-4"
                >
                  ‹
                </button>

                <button
                  type="button"
                  aria-label="Show next workflow image"
                  onClick={showNextLightboxImage}
                  className="absolute right-0 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-slate-950/80 text-3xl text-slate-200 shadow-xl hover:bg-cyan-300 hover:text-slate-950 sm:right-4"
                >
                  ›
                </button>
              </>
            )}

            <img
              src={imageLightbox.images[imageLightbox.index]}
              alt={`${imageLightbox.title} enlarged workflow ${imageLightbox.index + 1}`}
              className="max-h-[82vh] max-w-full rounded-2xl border border-cyan-400/20 bg-slate-900 object-contain shadow-2xl"
            />

            <div className="flex flex-wrap items-center justify-center gap-3 rounded-full border border-white/10 bg-slate-950/80 px-4 py-2 text-center text-xs text-slate-300 sm:text-sm">
              <span>{imageLightbox.title}</span>

              {imageLightbox.images.length > 1 && (
                <span className="text-cyan-300">
                  Image {imageLightbox.index + 1} of {imageLightbox.images.length}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

    </main>
  );
}

export default App;
