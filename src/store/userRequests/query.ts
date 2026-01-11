import api from "../baseAPIAxios";
import type { userRequestsType } from "./types";

export const userRequests = async (bid: userRequestsType) => {
  const response = await api.post("/api/userRequests", bid);
  return response.data;
};
