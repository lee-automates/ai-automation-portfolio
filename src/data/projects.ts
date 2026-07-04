import type { Project } from "../types/portfolio";

export const projects: Project[] = [
  {
    id: "email-intake",
    caseNo: "01",
    title: "AI Email Intake Pipeline",
    type: "Inbox Classification + Draft Reply System",
    status: "s",
    pdf: "/case-studies/ai-email-intake-pipeline.pdf",
    workflowImages: [
      "/workflow-images/ai-email-main-zap.png",
      "/workflow-images/ai-email-status-tracker-zap.png",
      "/workflow-images/ai-email-completion-tracker-zap.png",
    ],
    overview:
      "Classifies incoming emails, applies Gmail labels, prepares draft replies, and logs key inquiry details for easier follow-up.",
    proof:
      "Lead inquiries, support messages, payment questions, newsletters, and no-reply emails.",
    tools: ["Gmail", "Zapier", "AI by Zapier", "Google Sheets"],
    workflow: [
      "Email received",
      "AI classifies message",
      "Gmail label applied",
      "Draft reply created",
      "Inquiry logged",
    ],
    miniWorkflow: {
      description:
        "A simple view of how customer emails are checked, organized, drafted, or safely ignored.",
      nodes: [
        {
          id: "email-received",
          label: "Email received",
          description: "A new customer message enters the inbox.",
          tone: "neutral",
        },
        {
          id: "ai-classifies-message",
          label: "AI checks message",
          description:
            "AI reviews the message to decide whether it needs a response or should be ignored.",
          tone: "neutral",
        },
        {
          id: "valid-inquiry-path",
          label: "Valid Inquiry",
          description:
            "Valid customer inquiries continue to labeling, draft reply creation, and logging.",
          tone: "valid",
        },
        {
          id: "invalid-no-action-path",
          label: "No action needed",
          description:
            "Newsletters, no-reply emails, or unrelated messages stop safely without a draft reply.",
          tone: "invalid",
        },
        {
          id: "draft-label-log",
          label: "Draft + label + log",
          description:
            "The email is labeled, a Gmail draft is prepared, and the inquiry is saved for tracking.",
          tone: "valid",
        },
      ],
    },
    problem:
      "Business inboxes can quickly become messy when leads, support requests, billing questions, newsletters, and unrelated messages all arrive in the same place.",
    built:
      "I built an email intake workflow that classifies messages, applies Gmail labels, creates Gmail draft replies, and logs key details so important inquiries are easier to track and follow up on.",
    result:
      "The system is designed to reduce manual inbox sorting, keep inquiries organized, and prepare draft replies without auto-sending messages.",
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
      "Turns form submissions into qualified lead records, CRM updates, Gmail follow-up drafts, and owner alerts.",
    proof: "Hot, Warm, Cold, and Spam lead routing tests.",
    tools: ["Tally", "Zapier", "HubSpot", "Gmail", "Slack", "AI by Zapier"],
    workflow: [
      "Form submitted",
      "AI qualifies lead",
      "HubSpot record created",
      "Draft follow-up prepared",
      "Slack alert sent",
    ],
    miniWorkflow: {
      description:
        "A simple view of how new lead submissions are reviewed, qualified, saved to CRM, or stopped when they are spam.",
      nodes: [
        {
          id: "lead-form-submitted",
          label: "Lead form submitted",
          description:
            "A new lead submits their details through the intake form.",
          tone: "neutral",
        },
        {
          id: "ai-qualifies-lead",
          label: "AI reviews lead",
          description:
            "AI checks the lead's intent, service fit, quality, and spam signals.",
          tone: "neutral",
        },
        {
          id: "qualified-lead-route",
          label: "Qualified lead",
          description:
            "Valid leads continue to CRM tracking and follow-up preparation.",
          tone: "valid",
        },
        {
          id: "spam-no-action-route",
          label: "Spam or no-action",
          description:
            "Spam or low-quality submissions stop before CRM records, drafts, or owner alerts are created.",
          tone: "invalid",
        },
        {
          id: "crm-draft-alert",
          label: "CRM record + draft + alert",
          description:
            "A HubSpot record is created or updated, a Gmail draft is prepared, and the owner is alerted in Slack.",
          tone: "valid",
        },
      ],
    },
    problem:
      "New form leads often need scoring, CRM entry, follow-up drafting, and owner notification before anyone can take action.",
    built:
      "I built a lead intake workflow that reads form details, classifies the lead, creates CRM records, prepares a Gmail draft, and sends an owner alert.",
    result:
      "The system is designed to organize new lead submissions, prepare follow-up drafts, and keep CRM records ready before any email is sent.",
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
      "Website, coaching, fitness, and blank optional-answer booking scenarios.",
    tools: [
      "Calendly",
      "Google Calendar",
      "Zapier",
      "Gmail",
      "Airtable",
      "AI by Zapier",
    ],
    workflow: [
      "Booking created",
      "Calendar event detected",
      "AI prepares summary",
      "Draft email created",
      "Owner alert sent",
    ],
    miniWorkflow: {
      description:
        "A simple view of how consultation bookings become prep records while unrelated calendar events stop safely.",
      nodes: [
        {
          id: "consultation-booked",
          label: "Consultation booked",
          description:
            "A client books a consultation and the event appears on the calendar.",
          tone: "neutral",
        },
        {
          id: "calendar-event-checked",
          label: "Booking checked",
          description:
            "The workflow checks whether the calendar event is the consultation type this system should handle.",
          tone: "neutral",
        },
        {
          id: "valid-booking-route",
          label: "Valid booking",
          description:
            "Valid consultation bookings continue into appointment prep.",
          tone: "valid",
        },
        {
          id: "unrelated-event-ignored",
          label: "Other event ignored",
          description:
            "Unrelated calendar events stop before AI prep, draft creation, or owner alerts run.",
          tone: "invalid",
        },
        {
          id: "prep-draft-alert",
          label: "Prep + draft + alert",
          description:
            "An Airtable prep record is saved, a Gmail pre-call draft is prepared, and the owner receives an alert.",
          tone: "valid",
        },
      ],
    },
    problem:
      "Consultation bookings can include useful client details, but owners still need to review answers, prepare questions, and organize call context.",
    built:
      "I built an appointment prep workflow that turns booking details into a summary, pre-call questions, Gmail draft, Airtable prep record, and owner alert.",
    result:
      "The system is designed to organize booking context, prepare useful pre-call notes, and help owners enter appointments with clearer information.",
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
      "Classifies invoice emails, routes clear PDFs, creates review records, prepares ClickUp tasks, and sends owner alerts.",
    proof:
      "Email-body invoices, portal invoices, one-PDF invoices, multiple-PDF cases, and rejected non-invoice emails.",
    tools: ["Gmail", "Zapier", "PDF.co", "Airtable", "ClickUp", "Slack"],
    workflow: [
      "Invoice email received",
      "Source classified",
      "Record created",
      "Review task created",
      "Slack alert sent",
    ],
    miniWorkflow: {
      description:
        "A simple view of how invoice-related emails become review items, while non-invoice messages stop safely.",
      nodes: [
        {
          id: "invoice-email-received",
          label: "Invoice email received",
          description:
            "A new email that may contain invoice information enters the inbox.",
          tone: "neutral",
        },
        {
          id: "ai-checks-invoice",
          label: "AI checks invoice",
          description:
            "AI checks whether the message is invoice-related and what kind of review it needs.",
          tone: "neutral",
        },
        {
          id: "invoice-needs-review",
          label: "Invoice needs review",
          description:
            "Clear invoices, PDF invoices, portal invoices, missing-detail invoices, and unclear invoice-related messages continue to human review instead of being rejected.",
          tone: "valid",
        },
        {
          id: "not-invoice-route",
          label: "Not an invoice",
          description:
            "Non-invoice or no-action messages stop safely before review records, tasks, or alerts are created.",
          tone: "invalid",
        },
        {
          id: "review-item-created",
          label: "Review item created",
          description:
            "An Airtable record, ClickUp task, and Slack alert are created so the owner can review the invoice before taking action.",
          tone: "valid",
        },
      ],
    },
    problem:
      "Invoices can arrive as email text, PDF attachments, portal links, unclear files, or unrelated messages, which makes manual review slow and error-prone.",
    built:
      "I built an invoice review routing system that classifies invoice sources, creates invoice review records, creates ClickUp tasks, parses one clear PDF when safe, and alerts reviewers.",
    result:
      "The system is designed to organize invoice review work without approving payments, choosing unclear files, scraping portals, or replacing human approval.",
  },
];
