import api from "../http/api";
import type { ICountries } from "../interfaces/Countries";


export const getAllCountries = async (): Promise<ICountries[]> => {
  const response = await api.get<ICountries[]>("/all?fields=name,flags,region,capital,cca3");
  return response.data;
};