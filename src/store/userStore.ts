import { create } from "zustand";

interface UserState {
  email: string;
  setEmail: (email: string) => void;
  clearEmail: () => void;
  isLoggedIn: boolean;
}

export const useUserStore = create<UserState>((set) => ({
  email: "",
  isLoggedIn: false,
  setEmail: (email) => set({ email, isLoggedIn: true }),
  clearEmail: () => set({ email: "", isLoggedIn: false }),
}));
