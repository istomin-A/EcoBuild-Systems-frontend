import api from "../../baseAPIAxios";
import type { ResultSearchType } from './type'

export const getGoalSearch = async (query: string): Promise<ResultSearchType> => {
  const response = await api.get(`/api/search/project`, { params: { q: query } });
  return response.data;
};