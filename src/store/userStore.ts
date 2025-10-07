import { create } from "zustand";

type User = {
  email: string;
  token: string;
};

type UserState = {
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
};

export const useUserStore = create<UserState>((set) => ({
  user: null,
  login: (email) => set({ user: { email, token: "fake-token-123" } }),
  logout: () => set({ user: null }),
}));
