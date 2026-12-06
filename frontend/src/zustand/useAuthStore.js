import { create } from "zustand";
import api from "../api/axios";

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  loading: true,
  error: null,
  commitStats: null,
  commitStatsLoading: false,
  commitStatsError: null,
  loginWithGithub: (role) => {
    const githubUrl = new URL(import.meta.env.VITE_GITHUB_URL);
    githubUrl.searchParams.set("role", role);
    window.location.href = githubUrl.toString();
  },
  loginWithGoogle: (role) => {
    const googleUrl = new URL(import.meta.env.VITE_GOOGLE_URL);
    googleUrl.searchParams.set("role", role);
    window.location.href = googleUrl.toString();
  },
  fetchProfile: async () => {
    set({ loading: true, error: null });
    try {
      const response = await api.get("/auth/me");
      set({
        user: response.data.user,
        isAuthenticated: true,
        loading: false,
      });
    } catch (err) {
      set({
        user: null,
        isAuthenticated: false,
        loading: false,
        error: err.response?.data?.message || "Unauthorized",
      });
    }
  },
  setUser: (userData) =>
    set((state) => ({ user: { ...state.user, ...userData } })),
  fetchCommitStats: async () => {
    set({ commitStatsLoading: true, commitStatsError: null });
    try {
      const response = await api.get("/auth/commit-stats");
      set({
        commitStats: response.data?.data || null,
        commitStatsLoading: false,
      });
      return { success: true };
    } catch (err) {
      const error =
        err.response?.data?.message || "Failed to load commit stats";
      set({
        commitStats: null,
        commitStatsError: error,
        commitStatsLoading: false,
      });
      return { success: false, error };
    }
  },
  updateDob: async (dob) => {
    try {
      const response = await api.put("/auth/update-dob", { dob });
      set((state) => ({
        user: { ...state.user, dob: response.data.user.dob },
      }));
      return { success: true };
    } catch (err) {
      return {
        success: false,
        error: err.response?.data?.message || "Failed to update DOB",
      };
    }
  },
  logout: async () => {
    set({ loading: true, error: null });
    try {
      await api.post("/auth/logout");
      set({
        user: null,
        isAuthenticated: false,
        loading: false,
        error: null,
        commitStats: null,
        commitStatsLoading: false,
        commitStatsError: null,
      });
      return { success: true };
    } catch (err) {
      set({ loading: false });
      return {
        success: false,
        error: err.response?.data?.message || "Logout failed",
      };
    }
  },
  deleteAccount: async () => {
    set({ loading: true, error: null });
    try {
      const response = await api.delete("/auth/delete-account");
      set({
        user: null,
        isAuthenticated: false,
        loading: false,
        error: null,
        commitStats: null,
        commitStatsLoading: false,
        commitStatsError: null,
      });
      return {
        success: true,
        message: response.data?.message || "Account deleted successfully",
        redirectUrl: response.data?.redirectUrl,
      };
    } catch (err) {
      set({ loading: false });
      return {
        success: false,
        error: err.response?.data?.message || "Failed to delete account",
      };
    }
  },

  clearError: () => set({ error: null }),
}));