import api from "../baseAPIAxios";
import type { ProjectsType } from "./type";

export const getProjects = async (): Promise<ProjectsType> => {
  const response = await api.get("/api/projects");
  return response.data;
};
