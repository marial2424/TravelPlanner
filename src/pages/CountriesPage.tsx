import { useState, useEffect } from "react";
import { useCountries } from "../hooks/useCountries";
import {
  Typography,
  Grid,
  Container,
  CircularProgress,
  Button,
  Box,
} from "@mui/material";
import CountryCard from "../components/CountryCard";
import Filters from "../components/Filters";
import CountryModal from "../components/CountryModal";
import type { ICountries } from "../interfaces/Countries";

const CountriesPage = () => {
  const { countries, loading, error } = useCountries();

  // 1. ფილტრაციის სტეიტები
  const [searchTerm, setSearchTerm] = useState("");
  const [region, setRegion] = useState("All");
  const [showFavs, setShowFavs] = useState(false);
  const [visibleCount, setVisibleCount] = useState(20);

  // 2. ფავორიტების სტეიტი (Local Storage-დან წამოღება)
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem("favorite-countries");
    return saved ? JSON.parse(saved) : [];
  });

  // 3. მოდალის სტეიტები
  const [selectedCountry, setSelectedCountry] = useState<ICountries | null>(
    null,
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ეფექტი: ფავორიტების შენახვა ყოველ ცვლილებაზე
  useEffect(() => {
    localStorage.setItem("favorite-countries", JSON.stringify(favorites));
  }, [favorites]);

  // ეფექტი: ფილტრის შეცვლისას სიის "დარესეტება" 20-მდე
  useEffect(() => {
    setVisibleCount(20);
  }, [searchTerm, region, showFavs]);

  // ფავორიტების გადამრთველი
  const toggleFavorite = (cca3: string) => {
    setFavorites((prev) =>
      prev.includes(cca3) ? prev.filter((id) => id !== cca3) : [...prev, cca3],
    );
  };

  // მოდალის გახსნა
  const handleCountryClick = (country: ICountries) => {
    setSelectedCountry(country);
    setIsModalOpen(true);
  };

  // --- მთავარი ფილტრაციის ლოგიკა (250 ქვეყანაზე) ---
  const allFiltered = countries.filter((c) => {
    const matchesSearch = c.name.common
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesRegion = region === "All" || c.region === region;
    const matchesFavs = !showFavs || favorites.includes(c.cca3);
    return matchesSearch && matchesRegion && matchesFavs;
  });

  // საჩვენებელი ქვეყნები (მაგ: პირველი 20)
  const displayCountries = allFiltered.slice(0, visibleCount);

  if (loading)
    return <CircularProgress sx={{ display: "block", m: "auto", mt: 10 }} />;
  if (error)
    return (
      <Typography color="error" textAlign="center" mt={5}>
        {error}
      </Typography>
    );

  return (
    <Container sx={{ py: 5 }}>
      <Filters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        region={region}
        setRegion={setRegion}
        showFavs={showFavs}
        setShowFavs={setShowFavs}
      />

      <Typography variant="body2" sx={{ mb: 2, color: "text.secondary" }}>
        Showing {displayCountries.length} of {allFiltered.length} countries
      </Typography>

      <Grid container spacing={3}>
        {displayCountries.map((country) => (
          <Grid key={country.cca3} size={{ xs: 12, sm: 6, md: 3 }}>
            <CountryCard
              country={country}
              isFavorite={favorites.includes(country.cca3)}
              onToggleFavorite={() => toggleFavorite(country.cca3)}
              onClick={() => handleCountryClick(country)}
            />
          </Grid>
        ))}
      </Grid>

      {/* Load More ღილაკი */}
      {allFiltered.length > visibleCount && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
          <Button
            variant="contained"
            onClick={() => setVisibleCount((prev) => prev + 20)}
            sx={{
              borderRadius: 2,
              px: 4,
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            Load More ({allFiltered.length - visibleCount} left)
          </Button>
        </Box>
      )}

      <CountryModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        country={selectedCountry}
        isFavorite={
          selectedCountry ? favorites.includes(selectedCountry.cca3) : false
        }
        // გადავცემთ იგივე ფუნქციას, რასაც ბარათს ვაწვდიდით
        onToggleFavorite={() =>
          selectedCountry && toggleFavorite(selectedCountry.cca3)
        }
      />
    </Container>
  );
};

export default CountriesPage;
