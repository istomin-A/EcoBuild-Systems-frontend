import api from "../baseAPIAxios";

export const deleteUsersRequests = async (request_id: string) => {
  const response = await api.delete(`/api/userRequests/delete/${request_id}`);
  return response.data;
};
