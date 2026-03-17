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
import AddIcon from "@mui/icons-material/Add";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import LanguageIcon from "@mui/icons-material/Language";
import PeopleOutlineIcon from "@mui/icons-material/PeopleOutline";
import type { ICountries } from "../interfaces/Countries";

interface CountryCardProps {
  country: ICountries;
  onClick: () => void;
}

const CountryCard = ({ country, onClick }: CountryCardProps) => {
  return (
    <Card 
    onClick={onClick}
      sx={{
        borderRadius: 4,
        boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
        overflow: "hidden",
        height: "100%",
        position: "relative",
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
        }}
      >
        <IconButton
          size="small"
          sx={{
            bgcolor: "rgba(255,255,255,0.8)",
            backdropFilter: "blur(4px)",
            "&:hover": { bgcolor: "white" },
          }}
        >
          <FavoriteBorderIcon fontSize="small" sx={{ color: "#555" }} />
        </IconButton>
        <IconButton
          size="small"
          sx={{
            bgcolor: "rgba(255,255,255,0.8)",
            backdropFilter: "blur(4px)",
            "&:hover": { bgcolor: "white" },
          }}
        >
          <AddIcon fontSize="small" sx={{ color: "#555" }} />
        </IconButton>
      </Box>

      {/* დროშა */}
      <CardMedia
        component="img"
        height="180"
        image={country.flags.svg}
        alt={country.name.common}
        sx={{ borderBottom: "1px solid #f0f0f0" }}
      />

      <CardContent sx={{ p: 2.5 }}>
        {/* ქვეყნის სახელი */}
        <Typography
          variant="h6"
          sx={{ fontWeight: 700, mb: 1.5, color: "#1a1a1a" }}
        >
          {country.name.common}
        </Typography>

        {/* დეტალები */}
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

        {/* რეგიონის Chip */}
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
