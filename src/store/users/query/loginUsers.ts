import api from "../../baseAPIAxios";
import type { LoginRequest } from "../types";

export const LoginUsers = async (user: LoginRequest): Promise<LoginRequest> => {
  const response = await api.post("/users/login", user);
  return response.data;
};