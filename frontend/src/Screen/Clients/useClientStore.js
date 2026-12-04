import { create } from "zustand";
import api from "../../api/axios";

export const CLIENT_PROFILE_FIELDS = [
  { key: "username", label: "Username" },
  { key: "companyName", label: "Company name" },
  { key: "companySize", label: "Company size" },
  { key: "industry", label: "Industry" },
  { key: "bio", label: "Bio" },
  { key: "companyWebsite", label: "Company website" },
  { key: "contactPhone", label: "Contact phone" },
  { key: "email", label: "Email" },
  { key: "location", label: "Location" },
  { key: "preferredCommunication", label: "Preferred communication" },
];

const hasValue = (value) =>
  typeof value === "string" ? value.trim().length > 0 : value !== undefined && value !== null;

export const getClientProfileCompletion = (profile) => {
  const missing = CLIENT_PROFILE_FIELDS.filter(
    ({ key }) => !hasValue(profile?.[key])
  ).map(({ label }) => label);
  const total = CLIENT_PROFILE_FIELDS.length;
  const completed = total - missing.length;

  return {
    total,
    completed,
    missing,
    percent: Math.round((completed / total) * 100),
  };
};

export const useClientStore = create((set) => ({
  developers: [],
  developersLoading: false,
  developersError: null,
  fetchDevelopers: async () => {
    set({ developersLoading: true, developersError: null });
    try {
      const response = await api.get("/user/developers");
      const developers = response.data?.data || [];
      set({ developers, developersLoading: false });
      return { success: true, developers };
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "Failed to load developers";
      set({ developersLoading: false, developersError: errorMessage });
      return { success: false, error: errorMessage };
    }
  },
  clearDevelopersError: () => set({ developersError: null }),
  accountSaving: false,
  accountError: null,
  updateClientProfile: async (profileData) => {
    set({ accountSaving: true, accountError: null });
    try {
      const response = await api.put("/account/update", profileData);
      set({ accountSaving: false });
      return {
        success: true,
        user: response.data?.user,
        message: response.data?.message || "Account updated successfully",
      };
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "Failed to update account details";
      set({ accountSaving: false, accountError: errorMessage });
      return { success: false, error: errorMessage };
    }
  },
  clearAccountError: () => set({ accountError: null }),
  projects: [],
  projectsLoading: false,
  projectsError: null,
  fetchMyProjects: async () => {
    set({ projectsLoading: true, projectsError: null });
    try {
      const response = await api.get("/projects/my");
      const projects = response.data?.data || [];
      set({ projects, projectsLoading: false });
      return { success: true, projects };
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "Failed to load projects";
      set({ projectsLoading: false, projectsError: errorMessage });
      return { success: false, error: errorMessage };
    }
  },
  clearProjectsError: () => set({ projectsError: null }),
  projectSaving: false,
  projectError: null,
  createProject: async (projectData) => {
    set({ projectSaving: true, projectError: null });
    try {
      const response = await api.post("/projects", projectData);
      set({ projectSaving: false });
      return {
        success: true,
        project: response.data?.data,
        message: response.data?.message || "Project published successfully",
      };
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "Failed to publish project";
      set({ projectSaving: false, projectError: errorMessage });
      return { success: false, error: errorMessage };
    }
  },
  clearProjectError: () => set({ projectError: null }),
}));
