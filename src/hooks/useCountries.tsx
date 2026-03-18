import { useState, useEffect } from "react";
import { getAllCountries } from "../api/getAllCountries";
import type { ICountries } from "../interfaces/Countries";

export const useCountries = () => {
  const [countries, setCountries] = useState<ICountries[]>([]);
  const [error, setError] = useState<string | null>(null); 
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setLoading(true);
        const data = await getAllCountries();
        setCountries(data); 
        setError(null);
      } catch (err) {
        setError("Failed to fetch countries");
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  return { countries, loading, error };
};