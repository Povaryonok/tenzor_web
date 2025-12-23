export type LeadStatus = "new" | "in_progress" | "done";

export type LeadSource = "website" | "demo" | "support" | "other";

export type Lead = {
  id: string;
  fullName: string;
  email: string;
  company: string;
  solutionType: string;
  status: LeadStatus;
  source: LeadSource;
  createdAt: string;
};
