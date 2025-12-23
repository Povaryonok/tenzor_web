export type UserRole = "admin" | "moderator" | "client";

export type User = {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  isBlocked: boolean;
  createdAt: string;
};
