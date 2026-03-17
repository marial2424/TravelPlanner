import { AppBar, Toolbar, Typography, Button, Box, Container } from "@mui/material";
import LocationOnIcon from '@mui/icons-material/LocationOn'; 
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  return (
    <AppBar 
      position="static" 
      sx={{ 
        bgcolor: "white", 
        color: "black", 
        boxShadow: "none", 
        borderBottom: "1px solid #e0e0e0"
      }}
    >
      <Container maxWidth="lg">
        <Toolbar sx={{ justifyContent: "space-between", px: { xs: 0 } }}>
          <Box 
            sx={{ display: "flex", alignItems: "center", cursor: "pointer" }}
            onClick={() => navigate("/")}
          >
            <LocationOnIcon sx={{ color: "#2563eb", mr: 1, fontSize: 30 }} />
            <Typography variant="h6" sx={{ fontWeight: 800, color: "#0f172a" }}>
              TravelPlanner
            </Typography>
          </Box>
          <Button
            variant="contained"
            onClick={() => navigate("/countries")}
            sx={{
              bgcolor: "#2563eb",
              textTransform: "none",
              borderRadius: "8px",
              px: 3,
              fontWeight: 600,
              '&:hover': { bgcolor: "#1d4ed8" }
            }}
          >
            Plan a Trip
          </Button>

        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;