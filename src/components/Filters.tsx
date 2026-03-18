import { Box, TextField, MenuItem, Select, FormControlLabel, Checkbox } from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';

const Filters = ({ searchTerm, setSearchTerm, region, setRegion, showFavs, setShowFavs }: any) => {
  return (
    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 4, flexWrap: 'wrap' }}>
      <TextField
        placeholder="Search countries..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        slotProps={{ input: { startAdornment: <SearchIcon sx={{ mr: 1, color: 'gray' }} /> } }}
        sx={{ flex: 2, bgcolor: 'white', borderRadius: 2 }}
      />
      
      <Select
        value={region}
        onChange={(e) => setRegion(e.target.value)}
        sx={{ flex: 1, bgcolor: 'white', borderRadius: 2 }}
      >
        <MenuItem value="All">All Regions</MenuItem>
        <MenuItem value="Africa">Africa</MenuItem>
        <MenuItem value="Americas">Americas</MenuItem>
        <MenuItem value="Asia">Asia</MenuItem>
        <MenuItem value="Europe">Europe</MenuItem>
        <MenuItem value="Oceania">Oceania</MenuItem>
      </Select>

      <FormControlLabel
        control={
          <Checkbox 
            checked={showFavs} 
            onChange={(e) => setShowFavs(e.target.checked)}
            icon={<FavoriteBorderIcon />} 
            checkedIcon={<FavoriteIcon color="error" />}
          />
        }
        label="Show favorites only"
      />
    </Box>
  );
};

export default Filters