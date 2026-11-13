import { create } from "zustand";

const getInitialTheme = () => {
  if (typeof window === "undefined") return false;
  try { return localStorage.getItem("theme") === "dark"; }
  catch { return false; }
};

export const useThemeStore = create((set) => ({
  isDark: getInitialTheme(),
  setIsDark: (value) => set((state) => ({ isDark: value ?? !state.isDark })),
}));

export const useStore = create((set) => ({
  isHamIconClicked: false,
  setisHamIconClicked: (value) => set((state) => ({
    isHamIconClicked: value ?? !state.isHamIconClicked,
  })),
}));
