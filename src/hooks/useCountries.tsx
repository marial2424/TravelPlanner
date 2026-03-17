import { useState, useEffect } from "react";

import { getAllCountries } from "../api/getAllCountries";
import type { ICountries } from "../interfaces/Countries";

export const useCountries = () => {

  const [countries, setCountries] = useState<ICountries[]>([]);
  const [error, setError] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    getAllCountries().then(data => {
      setCountries(data);
      setLoading(false);
      setError(false)
      setCountries(data.slice(0, 20));
    });
  }, []);

  return { countries, loading, error };
};