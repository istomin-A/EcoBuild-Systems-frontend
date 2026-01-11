import api from "../baseAPIAxios";
import type { ProjectResponse } from "./type";

export const getProject = async (id: number): Promise<ProjectResponse> => {
  const response = await api.get(`/api/projects/${id}`);
  return response.data;
};
