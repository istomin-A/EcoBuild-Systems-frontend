import api from "../../baseAPIAxios";
import type { User } from "../types";

export const updateUsername = async (userId: string, oldUsername: string, newUsername: string): Promise<User> => {
  const response = await api.patch(`/users/update-name/${userId}`, { oldUsername, newUsername });
  return response.data;
};