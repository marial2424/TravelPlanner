import { Container, CircularProgress, Typography, Grid } from "@mui/material";
import { useCountries } from "../hooks/useCountries"; 
import type { ICountries } from "../interfaces/Countries";
import CountryCard from "../components/CountryCard";


const CountriesPage = () => {
  const { countries, loading, error } = useCountries();

  if (loading) return <CircularProgress />;
  if (error) return <Typography color="error">{error}</Typography>;

  return (
    <Container sx={{ py: 5 }}>
      <Grid container spacing={3}>
        {countries.map((country: ICountries) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={country.cca3}>
          <CountryCard country={country} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default CountriesPage;