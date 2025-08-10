import { create } from "zustand";

export const useSearchStore = create((set) => ({
  data: null,
  isFetching: false,
  setData: (value) => {
    set({ data: value });
  },
  setIsFetching: (bool) => {
    set({ isFetching: bool });
  },
}));
