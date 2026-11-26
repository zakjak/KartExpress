import { create } from "zustand";

type pageStore = {
  page: number;
  increasePageNumber: (page: number) => void;
};

export const usePartnerPageCount = create<pageStore>((set) => ({
  page: 1,
  increasePageNumber: (page: number) => set(() => ({ page })),
}));
