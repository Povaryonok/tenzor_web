import { create } from "zustand";

type SearchState = {
  query: string;
  setQuery: (value: string) => void;
  industryFilter: string | null;
  setIndustryFilter: (value: string | null) => void;
};

export const useSearchStore = create<SearchState>((set) => ({
  query: "",
  setQuery: (query) => set({ query }),
  industryFilter: null,
  setIndustryFilter: (industryFilter) => set({ industryFilter }),
}));
