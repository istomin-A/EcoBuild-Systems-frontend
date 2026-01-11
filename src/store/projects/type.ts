export interface InfoProjects {
  id?: number;
  name: string;
  description: string;
  image: string;
  price?: number;
  total_area?: number;
  living_area?: number;
}

export interface ProjectsType {
  success: boolean;
  data: InfoProjects[];
}

export interface ProjectResponse {
  data: InfoProjects;
}