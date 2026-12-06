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

  actionUserId: null,
  approveUser: async (id) => {
    set({ actionUserId: id });
    try {
      const response = await api.patch(`/admin/users/${id}/approve`);
      const updated = response.data?.data;

      set((state) => ({
        users: state.users.map((user) =>
          user._id === id
            ? { ...user, ...(updated || {}), status: "approved" }
            : user,
        ),
        selectedUser:
          state.selectedUser?._id === id
            ? { ...state.selectedUser, ...(updated || {}), status: "approved" }
            : state.selectedUser,
        actionUserId: null,
      }));

      return { success: true, user: updated };
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "Failed to approve user";
      set({ actionUserId: null });
      return { success: false, error: errorMessage };
    }
  },
  rejectUser: async (id, reason) => {
    set({ actionUserId: id });
    try {
      const response = await api.patch(`/admin/users/${id}/reject`, {
        reason,
      });

      set((state) => ({
        users: state.users.filter((user) => user._id !== id),
        selectedUser:
          state.selectedUser?._id === id ? null : state.selectedUser,
        actionUserId: null,
      }));

      return { success: true, data: response.data?.data };
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "Failed to reject user";
      set({ actionUserId: null });
      return { success: false, error: errorMessage };
    }
  },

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
