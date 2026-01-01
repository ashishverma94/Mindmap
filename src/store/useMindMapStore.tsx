import { create } from "zustand";

type MindMapStore = {
  currentNodeId: string | null;
  currentSummary: string;
  currentTitle: string;
  setCurrentNode: (id: string, summary: string, title: string) => void;
};

export const useMindMapStore = create<MindMapStore>((set) => ({
  currentNodeId: null,
  currentSummary: "",
  currentTitle: "",
  setCurrentNode: (id, title, summary) =>
    set({
      currentNodeId: id,
      currentTitle: title,
      currentSummary: summary,
    }),
}));
