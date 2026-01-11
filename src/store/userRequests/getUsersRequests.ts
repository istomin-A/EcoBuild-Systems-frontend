import api from "../baseAPIAxios";

export const getUsersRequests = async () => {
  const response = await api.get("/api/userRequests");
  return response.data;
};
