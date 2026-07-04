import type { IconType } from "react-icons";
import type { ComponentType } from "react";
import {
  SiAirtable,
  SiCalendly,
  SiClickup,
  SiGmail,
  SiGooglecalendar,
  SiGoogledrive,
  SiGooglesheets,
  SiHubspot,
  SiTelegram,
  SiZapier,
} from "react-icons/si";
import { FaFilePdf, FaRobot, FaSlack } from "react-icons/fa";
import { tools } from "../data/tools";
import {
  CanvaFallbackIcon,
  TallyIcon,
} from "./ToolIcons";

type ToolIcon = {
  Icon?: IconType;
  CustomIcon?: ComponentType<{ className?: string }>;
  imageSrc?: string;
  color?: string;
};

const toolIcons: Record<string, ToolIcon> = {
  Zapier: { Icon: SiZapier, color: "#ff4f00" },
  "AI by Zapier": { Icon: FaRobot, color: "#2dd4bf" },
  Gmail: { Icon: SiGmail, color: "#ea4335" },
  HubSpot: { Icon: SiHubspot, color: "#ff7a59" },
  Airtable: { Icon: SiAirtable, color: "#18bfff" },
  ClickUp: { Icon: SiClickup, color: "#7b68ee" },
  Slack: { Icon: FaSlack, color: "#4a154b" },
  Calendly: { Icon: SiCalendly, color: "#006bff" },
  "Google Calendar": { Icon: SiGooglecalendar, color: "#4285f4" },
  "Google Sheets": { Icon: SiGooglesheets, color: "#0f9d58" },
  "Google Drive": { Icon: SiGoogledrive, color: "#fbbc04" },
  "PDF.co": { Icon: FaFilePdf, color: "#ef4444" },
  Tally: { CustomIcon: TallyIcon, color: "#06b6d4" },
  Telegram: { Icon: SiTelegram, color: "#26a5e4" },
  Canva: { CustomIcon: CanvaFallbackIcon, color: "#06b6d4" },
  Fathom: { imageSrc: "/tool-icons/fathom.png" },
  ZeroBounce: { imageSrc: "/tool-icons/zerobounce.png" },
  NeverBounce: { imageSrc: "/tool-icons/neverbounce.png" },
};

function ToolCard({ tool }: { tool: string }) {
  const toolIcon = toolIcons[tool];
  const Icon = toolIcon?.Icon;
  const CustomIcon = toolIcon?.CustomIcon;

  return (
    <span className="flex min-h-12 shrink-0 items-center gap-2.5 rounded-full border border-slate-900/10 bg-white/75 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm shadow-slate-900/5 transition hover:border-cyan-500/40 hover:bg-cyan-500/[0.08] hover:text-slate-950 md:min-h-14 md:px-5 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-200 dark:shadow-none dark:hover:border-cyan-400/40 dark:hover:bg-cyan-400/[0.06] dark:hover:text-white">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-900/10 bg-white text-xs font-bold text-slate-700 dark:border-white/10 dark:bg-slate-950/80 dark:text-slate-200">
        {toolIcon?.imageSrc ? (
          <img
            src={toolIcon.imageSrc}
            alt=""
            aria-hidden="true"
            className="h-6 w-6 rounded-md object-contain"
          />
        ) : CustomIcon ? (
          <CustomIcon className="h-5 w-5" />
        ) : Icon ? (
          <Icon
            className="h-5 w-5"
            style={{ color: toolIcon.color }}
            aria-hidden="true"
          />
        ) : null}
      </span>
      <span>{tool}</span>
    </span>
  );
}

export default function Tools() {
  return (
    <section id="tools" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-700 dark:text-cyan-300">
          Tools & Platforms
        </p>

        <h2 className="mt-4 text-4xl font-bold md:text-5xl">
          Tools I Work With
        </h2>

        <p className="mt-6 text-lg leading-8 text-slate-700 dark:text-slate-300">
          A focused set of tools I've used while building automation systems
          across intake, CRM, scheduling, documents, alerts, and workflow
          routing.
        </p>
      </div>

      <div className="tools-marquee mt-10 overflow-hidden">
        <div className="tools-marquee-track flex w-max flex-nowrap">
          <div className="flex flex-nowrap gap-2.5 pr-2.5">
            {tools.map((tool) => (
              <ToolCard key={tool} tool={tool} />
            ))}
          </div>

          <div
            className="tools-marquee-copy flex flex-nowrap gap-2.5 pr-2.5"
            aria-hidden="true"
          >
            {tools.map((tool) => (
              <ToolCard key={`copy-${tool}`} tool={tool} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
