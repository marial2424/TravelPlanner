import api from "../http/api";
import type { ICountries } from "../interfaces/Countries";


export const getAllCountries = async (): Promise<ICountries[]> => {
  const response = await api.get<ICountries[]>("/all?fields=name,flags,region,subregion,capital,cca3,population");
  return response.data;
};