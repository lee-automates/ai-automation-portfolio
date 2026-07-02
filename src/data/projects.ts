import type { Project } from "../types/portfolio";

export const projects: Project[] = [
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
