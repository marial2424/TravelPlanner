import {
  Dialog,
  DialogContent,
  Box,
  Typography,
  IconButton,
  Grid,
  Button,
  Stack,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import AddIcon from "@mui/icons-material/Add";
import type { ICountries } from "../interfaces/Countries";
import FavoriteIcon from "@mui/icons-material/Favorite"; // სავსე გული

interface Props {
  open: boolean;
  onClose: () => void;
  country: ICountries | null;
  isFavorite: boolean; // დაამატე ეს
  onToggleFavorite: () => void; // დაამატე ეს
}

const CountryModal = ({
  open,
  onClose,
  country,
  isFavorite,
  onToggleFavorite,
}: Props) => {
  if (!country) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{ sx: { borderRadius: 5, overflow: "hidden" } }}
    >
      {/* ზედა სექცია დროშით */}
      <Box
        sx={{
          height: 200,
          position: "relative",
          backgroundImage: `url(${country.flags.svg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "flex-end",
          p: 3,
          "&::after": {
            // მუქი ფენა ტექსტის უკეთ წასაკითხად
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            bgcolor: "rgba(0,0,0,0.3)",
          },
        }}
      >
        <IconButton
          onClick={onClose}
          sx={{
            position: "absolute",
            top: 10,
            right: 10,
            bgcolor: "white",
            "&:hover": { bgcolor: "#eee" },
            zIndex: 1,
          }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>

        <Box sx={{ position: "relative", zIndex: 1, color: "white" }}>
          <Typography variant="h4" fontWeight="bold">
            {country.name.common}
          </Typography>
          <Typography variant="subtitle1" sx={{ opacity: 0.9 }}>
            {country.name.official}
          </Typography>
        </Box>
      </Box>

      <DialogContent sx={{ p: 4 }}>
        {/* ღილაკები */}
        <Stack direction="row" spacing={2} sx={{ mb: 4 }}>
          <Button
            variant="outlined"
            onClick={onToggleFavorite} // აქ ვიძახებთ ფუნქციას
            startIcon={
              isFavorite ? (
                <FavoriteIcon sx={{ color: "red" }} />
              ) : (
                <FavoriteBorderIcon />
              )
            }
            sx={{ flex: 1, textTransform: "none" }}
          >
            {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
          </Button>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            sx={{
              borderRadius: 2,
              flex: 1,
              textTransform: "none",
              bgcolor: "#3b82f6",
            }}
          >
            Add to Trip
          </Button>
        </Stack>

        {/* ინფორმაციის გრიდი */}
        <Grid container spacing={3}>
          <InfoItem
            label="Region"
            value={country.region}
            subValue={country.region}
            icon="📍"
          />
          <InfoItem
            label="Currency"
            value={Object.values(country.currencies || {})[0]?.name}
            subValue={Object.values(country.currencies || {})[0]?.symbol}
            icon="💰"
          />

          <InfoItem label="Capital" value={country.capital?.[0]} icon="🔵" />
          <InfoItem
            label="Languages"
            value={Object.values(country.languages || {}).join(", ")}
            icon="🌐"
          />

          <InfoItem
            label="Population"
            value={country.population?.toLocaleString()}
            icon="👥"
          />
          <InfoItem
            label="Timezones"
            value={country.timezones?.[0]}
            icon="⏰"
          />

          <InfoItem
            label="Area"
            value={`${country.area?.toLocaleString()} km²`}
            icon="📐"
          />
          <InfoItem
            label="Continents"
            value={country.continents?.[0]}
            icon="🌍"
          />
        </Grid>
      </DialogContent>
    </Dialog>
  );
};

// პატარა კომპონენტი თითოეული ველისთვის
const InfoItem = ({ label, value, subValue, icon }: any) => (
  <Grid size={{ xs: 6 }} sx={{ display: "flex", gap: 2 }}>
    <Box sx={{ fontSize: 24 }}>{icon}</Box>
    <Box>
      <Typography variant="body2" fontWeight="bold" color="text.primary">
        {label}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {value || "N/A"}
      </Typography>
      {subValue && (
        <Typography
          variant="caption"
          color="text.disabled"
          sx={{ display: "block" }}
        >
          {subValue}
        </Typography>
      )}
    </Box>
  </Grid>
);

export default CountryModal;
