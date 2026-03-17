export interface ICountries {
  cca3: string;
  name: {
    common: string;
    official: string;
    nativeName: Record<
      string,
      {
        official: string;
        common: string;
      }
    >;
  };
  flags: {
    png: string;
    svg: string;
    alt?: string;
  };
  capital: string[];
  region: string;
  currencies: Record<string, { name: string; symbol: string }>;
  languages: Record<string, string>;
  population: number;
  area: number;
  timezones: string[];
  continents: string[];
}
