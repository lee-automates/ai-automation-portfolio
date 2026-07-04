export type Service = {
  icon: "intake" | "ai" | "crm" | "admin";
  title: string;
  description: string;
};

export type MiniWorkflowNode = {
  id: string;
  label: string;
  description: string;
  tone: "neutral" | "valid" | "invalid";
};

export type ProjectMiniWorkflow = {
  description: string;
  nodes: MiniWorkflowNode[];
};

export type Project = {
  id: string;
  caseNo: string;
  title: string;
  type: string;
  status: string;
  pdf: string;
  workflowImages: string[];
  overview: string;
  proof: string;
  tools: string[];
  workflow: string[];
  miniWorkflow?: ProjectMiniWorkflow;
  problem: string;
  built: string;
  result: string;
};

export type ImageLightboxState = {
  images: string[];
  title: string;
  index: number;
} | null;
