import { api } from "@/lib/api";

export type UserRole = "admin" | "moderator" | "client";

export type AdminUser = {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  isBlocked: boolean;
  createdAt: string;
};

export async function getUsers(): Promise<AdminUser[]> {
  const { data } = await api.get<AdminUser[]>("/admin/users");
  return data;
}

export async function getUserById(id: string): Promise<AdminUser> {
  const { data } = await api.get<AdminUser>(`/admin/users/${id}`);
  return data;
}

export async function updateUser(
  id: string,
  payload: Partial<Pick<AdminUser, "role" | "isBlocked">>
): Promise<AdminUser> {
  const { data } = await api.patch<AdminUser>(`/admin/users/${id}`, payload);
  return data;
}
