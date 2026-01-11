import api from "../../baseAPIAxios";
import type { GetFavoriteType } from '../types'

export const getFavorite = async (userId: string): Promise<GetFavoriteType> => {
  const response = await api.get(`/users/${userId}/favorite`);
  return response.data;
};
