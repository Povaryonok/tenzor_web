import { create } from "zustand";

type AuthState = {
  isLoading: boolean;
  setLoading: (value: boolean) => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  isLoading: false,
  setLoading: (value) => set({ isLoading: value }),
}));
