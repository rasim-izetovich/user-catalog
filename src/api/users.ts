import axios from "axios";
import type { UsersResponse } from "../types/user";

const BASE_URL = "https://dummyjson.com";

export const getUsers = async (limit = 10, skip = 0): Promise<UsersResponse> => {
  const { data } = await axios.get<UsersResponse>(`${BASE_URL}/users`, {
    params: { limit, skip },
  });
  return data;
};

export const searchUsers = async (query: string, limit = 10, skip = 0): Promise<UsersResponse> => {
  const { data } = await axios.get<UsersResponse>(`${BASE_URL}/users/search`, {
    params: { q: query, limit, skip },
  });
  return data;
};