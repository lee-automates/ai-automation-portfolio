export type Service = {
  icon: string;
  title: string;
  description: string;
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
  problem: string;
  built: string;
  result: string;
};

export type ImageLightboxState = {
  images: string[];
  title: string;
  index: number;
} | null;
