import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  IconButton,
  Chip,
  Stack,
} from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite"; // დავამატე წითელი გულისთვის
import AddIcon from "@mui/icons-material/Add";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import LanguageIcon from "@mui/icons-material/Language";
import PeopleOutlineIcon from "@mui/icons-material/PeopleOutline";
import type { ICountries } from "../interfaces/Countries";

interface CountryCardProps {
  country: ICountries;
  onClick: () => void;
  isFavorite: boolean; // სავალდებულო გახდა
  onToggleFavorite: () => void; // სავალდებულო გახდა
}

const CountryCard = ({ country, onClick, isFavorite, onToggleFavorite }: CountryCardProps) => {
  return (
    <Card
      onClick={onClick}
      sx={{
        borderRadius: 4,
        boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
        overflow: "hidden",
        height: "100%",
        position: "relative",
        cursor: "pointer",
        transition: "transform 0.2s",
        "&:hover": { transform: "translateY(-5px)" },
      }}
    >
      {/* ზედა ღილაკები დროშაზე */}
      <Box
        sx={{
          position: "absolute",
          top: 12,
          right: 12,
          display: "flex",
          gap: 1,
          zIndex: 2, // რომ დროშის ზემოთ იყოს
        }}
      >
        <IconButton
          size="small"
          onClick={(e) => {
            e.stopPropagation(); // რომ მოდალი არ გაიხსნას
            onToggleFavorite();
          }}
          sx={{
            bgcolor: "rgba(255,255,255,0.8)",
            backdropFilter: "blur(4px)",
            "&:hover": { bgcolor: "white" },
          }}
        >
          {isFavorite ? (
            <FavoriteIcon fontSize="small" sx={{ color: "#f44336" }} />
          ) : (
            <FavoriteBorderIcon fontSize="small" sx={{ color: "#555" }} />
          )}
        </IconButton>
        <IconButton
          size="small"
          onClick={(e) => e.stopPropagation()}
          sx={{
            bgcolor: "rgba(255,255,255,0.8)",
            backdropFilter: "blur(4px)",
            "&:hover": { bgcolor: "white" },
          }}
        >
          <AddIcon fontSize="small" sx={{ color: "#555" }} />
        </IconButton>
      </Box>

      <CardMedia
        component="img"
        height="180"
        image={country.flags.svg}
        alt={country.name.common}
        sx={{ borderBottom: "1px solid #f0f0f0" }}
      />

      <CardContent sx={{ p: 2.5 }}>
        <Typography
          variant="h6"
          sx={{ fontWeight: 700, mb: 1.5, color: "#1a1a1a" }}
        >
          {country.name.common}
        </Typography>

        <Stack spacing={1} sx={{ mb: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <LocationOnOutlinedIcon sx={{ fontSize: 18, color: "#757575" }} />
            <Typography variant="body2" color="text.secondary">
              {country.region}
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <LanguageIcon sx={{ fontSize: 18, color: "#757575" }} />
            <Typography variant="body2" color="text.secondary">
              Capital: {country.capital ? country.capital[0] : "N/A"}
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <PeopleOutlineIcon sx={{ fontSize: 18, color: "#757575" }} />
            <Typography variant="body2" color="text.secondary">
              {country.population?.toLocaleString()} people
            </Typography>
          </Box>
        </Stack>

        <Chip
          label={country.region}
          size="small"
          sx={{
            bgcolor: "#e3f2fd",
            color: "#1976d2",
            fontWeight: 600,
            borderRadius: 1.5,
          }}
        />
      </CardContent>
    </Card>
  );
};

export default CountryCard;