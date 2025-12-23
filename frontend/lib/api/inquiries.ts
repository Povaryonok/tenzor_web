import { api } from "@/lib/api";
import type { Lead, LeadStatus } from "@/types/lead";

export type CreateInquiryPayload = {
  fullName: string;
  email: string;
  company: string;
  phone?: string;
  solutionType: string;
  message?: string;
  source?: string;
};

export async function createInquiry(payload: CreateInquiryPayload) {
  const { data } = await api.post<{ id: string }>("/inquiries", payload);
  return data;
}

export async function getInquiries(params?: {
  status?: LeadStatus;
  search?: string;
}) {
  const { data } = await api.get<Lead[]>("/admin/inquiries", {
    params,
  });
  return data;
}
