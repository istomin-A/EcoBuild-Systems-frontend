import api from "../baseAPIAxios";

export const loginAdmin = async (data: { admin_name: string; password: string }) => {
  const response = await api.post("/api/admin/login", data);
  return response.data;
};