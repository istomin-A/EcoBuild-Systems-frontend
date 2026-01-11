import api from "../../baseAPIAxios";
import type { User } from "../types";
import type { InfoProjects } from '../../projects/type'

export const updateFavorite = async (userId: string, project: InfoProjects): Promise<User> => {
  const response = await api.patch(`/users/favorite/${userId}`, { project });
  return response.data;
};