import { useState } from "react";
import CountryModal from "../components/CountryModal";
import type { ICountries } from "../interfaces/Countries";
import { useCountries } from "../hooks/useCountries";
import { CircularProgress, Container, Grid, Typography } from "@mui/material";
import CountryCard from "../components/CountryCard";

const CountriesPage = () => {
  const [selectedCountry, setSelectedCountry] = useState<ICountries | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { countries, loading, error } = useCountries();

  const handleCountryClick = (country: ICountries) => {
    setSelectedCountry(country);
    setIsModalOpen(true);
  };

  if (loading) return <CircularProgress />;
  if (error) return <Typography color="error">{error}</Typography>;

  return (
    <Container sx={{ py: 5 }}>
      <Grid container spacing={3}>
        {countries.map((country: ICountries) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={country.cca3}>
            <CountryCard 
              country={country} 
              onClick={() => handleCountryClick(country)} 
            />
          </Grid>
          // აქედან მოდალი წავშალეთ!
        ))}
      </Grid>

      {/* მოდალი გადმოვიტანეთ აქ, Grid-ის გარეთ */}
      <CountryModal 
        country={selectedCountry} 
        open={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </Container>
  );
};
export default CountriesPage;