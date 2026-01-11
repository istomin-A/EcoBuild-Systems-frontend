import api from "../../baseAPIAxios";
import type { User } from "../types";

export const updatePassword = async (userId: string, oldPassword: string, newPassword: string): Promise<User> => {
  const response = await api.patch(`/users/update-password/${userId}`, { oldPassword, newPassword });
  return response.data;
};