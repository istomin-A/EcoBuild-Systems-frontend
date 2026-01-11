import api from "../../baseAPIAxios";
import type { GetFavoriteType } from '../types'

export const deleteFavorite = async (userId: string, projectId: number): Promise<GetFavoriteType> => {
  const response = await api.delete(`/users/favorite/${userId}`, { data: { project_id: projectId } });
  return response.data;
};
