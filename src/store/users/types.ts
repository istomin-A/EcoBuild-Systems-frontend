import type { InfoProjects } from "../projects/type";

export interface User {
  id: number;
  user_id: string;
  username: string;
  password: string;
  date_reg: string;
  token?: string;
  favorite?: InfoProjects[];
}

export interface GetFavoriteType {
  favorite: InfoProjects[]
}

export type LoginRequest = {
  username: string
  password: string
  token?: string;
}