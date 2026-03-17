import { Button, Typography, Box, Stack, Container, Avatar, Grid } from "@mui/material";
import React from "react";
import { useNavigate } from "react-router-dom";
// აიქონების იმპორტი
import TravelExploreIcon from "@mui/icons-material/TravelExplore";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";

const WelcomePage: React.FC = () => {
  const navigate = useNavigate();

  const features = [
    {
      title: "Discover Countries",
      desc: "Browse through a comprehensive list of countries with detailed information, flags, and key facts about each destination.",
      icon: <TravelExploreIcon />,
      bgColor: "#e3f2fd",
      iconColor: "#1976d2",
    },
    {
      title: "Save Favorites",
      desc: "Mark countries as favorites and easily access them later. Filter by your favorite destinations to plan future trips.",
      icon: <FavoriteBorderIcon />,
      bgColor: "#e8f5e9",
      iconColor: "#2e7d32",
    },
    {
      title: "Plan Trips",
      desc: "Create custom travel itineraries by selecting multiple countries. Save your trips and access them anytime for future reference.",
      icon: <CalendarMonthIcon />,
      bgColor: "#f3e5f5",
      iconColor: "#9c27b0",
    },
  ];

  const steps = [
  { id: 1, title: "Browse Countries", desc: "Explore our comprehensive list of countries with flags and information" },
  { id: 2, title: "Add to Favorites", desc: "Mark interesting destinations as favorites for easy access" },
  { id: 3, title: "Plan Your Trip", desc: "Use our trip planner to create custom itineraries" },
  { id: 4, title: "Save & Share", desc: "Save your travel plans and access them anytime" },
];

  return (
    <Box sx={{ textAlign: "center", py: 8, bgcolor: "#f8faff" }}>
      {/* Hero Section */}
      <Typography variant="h2" sx={{ fontWeight: 800, mb: 1 }}>
        Plan Your Perfect
      </Typography>
      <Typography variant="h2" sx={{ fontWeight: 800, color: "#2563eb", mb: 2 }}>
        Adventure
      </Typography>
      
      <Typography variant="body1" sx={{ color: "text.secondary", mb: 4, maxWidth: "600px", mx: "auto" }}>
        Discover amazing destinations, create personalized travel itineraries, and save your favorite places. Your next adventure is just a click away.
      </Typography>

      <Stack direction="row" spacing={2} justifyContent="center" sx={{ mb: 10 }}>
        <Button 
          variant="contained" 
          onClick={() => navigate("/countries")}
          sx={{ textTransform: "none", borderRadius: "8px", px: 4, py: 1.5, bgcolor: "#2563eb" }}
        >
          Explore Places
        </Button>
        <Button 
          variant="outlined" 
          sx={{ textTransform: "none", borderRadius: "8px", px: 4, py: 1.5, borderColor: "#2563eb", color: "#2563eb" }}
        >
          Learn More
        </Button>
      </Stack>

      {/* Features Cards Section */}
      <Container maxWidth="lg">
        <Grid container spacing={3}>
          {features.map((item, index) => (
            <Grid size={{ xs: 12, md: 4 }} key={index}>
              <Box 
                sx={{ 
                  p: 4, 
                  bgcolor: "white", 
                  textAlign: "center", 
                  borderRadius: 4,
                  height: "100%",
                  boxShadow: "0px 4px 20px rgba(0,0,0,0.05)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center"
                }}
              >
                <Avatar 
                  sx={{ 
                    bgcolor: item.bgColor, 
                    color: item.iconColor, 
                    width: 60, 
                    height: 60, 
                    mb: 3 
                  }}
                >
                  {item.icon}
                </Avatar>
                
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  {item.title}
                </Typography>
                
                <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.6 }}>
                  {item.desc}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
      <Box sx={{ py: 10, bgcolor: "#f8faff", textAlign: "center" }}>
  <Container maxWidth="lg">
    {/* სექციის სათაური */}
    <Typography variant="h4" sx={{ fontWeight: 800, mb: 6, color: "#0f172a" }}>
      How it works
    </Typography>

    <Grid container spacing={4}>
      {steps.map((step) => (
        <Grid size={{ xs: 12, sm: 6, md: 3 }} key={step.id}>
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            
            {/* ლურჯი წრე ნომრით */}
            <Avatar
              sx={{
                bgcolor: "#2563eb", // ლურჯი ფერი
                width: 50,
                height: 50,
                fontSize: "1.2rem",
                fontWeight: "bold",
                mb: 2,
                boxShadow: "0px 4px 10px rgba(37, 99, 235, 0.3)",
              }}
            >
              {step.id}
            </Avatar>

            {/* ტექსტური ნაწილი */}
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
              {step.title}
            </Typography>
            
            <Typography variant="body2" sx={{ color: "text.secondary", px: 2, lineHeight: 1.5 }}>
              {step.desc}
            </Typography>

          </Box>
        </Grid>
      ))}
    </Grid>
  </Container>
</Box>
    </Box>
  );
};

export default WelcomePage;