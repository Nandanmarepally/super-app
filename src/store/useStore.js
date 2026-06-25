import { create } from "zustand";

const NOTES_KEY = "super_app_notes";

export const useStore = create((set) => ({
  user: {
    name: "",
    username: "",
    email: "",
    mobile: "",
  },
  categories: [],
  notes: localStorage.getItem(NOTES_KEY) || "",

  setUser: (userData) => set({ user: userData }),

  setCategories: (categoryArray) => set({ categories: categoryArray }),

  setNotes: (noteText) => {
    localStorage.setItem(NOTES_KEY, noteText);
    set({ notes: noteText });
  },

  resetStore: () =>
    set({
      user: { name: "", username: "", email: "", mobile: "" },
      categories: [],
      notes: "",
    }),
}));
