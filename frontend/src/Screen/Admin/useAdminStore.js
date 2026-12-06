import { create } from "zustand";
import api from "../../api/axios";

export const useAdminStore = create((set) => ({
  users: [],
  usersLoading: false,
  usersError: null,
  fetchUsers: async () => {
    set({ usersLoading: true, usersError: null });
    try {
      const response = await api.get("/admin/users");
      const users = response.data?.data || [];
      set({ users, usersLoading: false });
      return { success: true, users };
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "Failed to load users";
      set({ usersLoading: false, usersError: errorMessage });
      return { success: false, error: errorMessage };
    }
  },
  clearUsersError: () => set({ usersError: null }),

  approvedUserIds: [],
  approveUser: (id) =>
    set((state) =>
      state.approvedUserIds.includes(id)
        ? { approvedUserIds: state.approvedUserIds }
        : { approvedUserIds: [...state.approvedUserIds, id] },
    ),
  resetApprovals: () => set({ approvedUserIds: [] }),

  selectedUser: null,
  selectedUserLoading: false,
  selectedUserError: null,
  fetchUserById: async (id) => {
    set({
      selectedUser: null,
      selectedUserLoading: true,
      selectedUserError: null,
    });
    try {
      const response = await api.get(`/admin/users/${id}`);
      const user = response.data?.data || null;
      set({ selectedUser: user, selectedUserLoading: false });
      return { success: true, user };
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "Failed to load user";
      set({ selectedUserLoading: false, selectedUserError: errorMessage });
      return { success: false, error: errorMessage };
    }
  },
  clearSelectedUser: () =>
    set({
      selectedUser: null,
      selectedUserLoading: false,
      selectedUserError: null,
    }),
}));
