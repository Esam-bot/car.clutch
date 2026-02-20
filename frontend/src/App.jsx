import Layout from './components/Layout'
import CarCard from './components/CarCard'
import { Box, Typography, TextField, InputAdornment, Button } from '@mui/material'
import { Search as SearchIcon } from '@mui/icons-material'
import { useState } from 'react'
import carData from './data/carData.json'

function App() {
  const [searchTerm, setSearchTerm] = useState('')

  // Filter cars based on search term
  const filteredCars = carData.filter(car => {
    const searchString = searchTerm.toLowerCase()
    
    // Handle both data structures
    const make = car.vehicle?.make || car.car_make || ''
    const model = car.vehicle?.model || car.car_model || ''
    const year = car.vehicle?.year || car.car_model_year || ''
    const description = car.car_description || ''
    
    return (
      make.toLowerCase().includes(searchString) ||
      model.toLowerCase().includes(searchString) ||
      year.toString().includes(searchString) ||
      description.toLowerCase().includes(searchString)
    )
  })

  return (
    <Layout>
      <Box>
        {/* Search Bar Section */}
        <Box
          sx={{
            mb: 3,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <TextField
            placeholder="Search cars or keywords"
            variant="outlined"
            size="small"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: 20 }} />
                </InputAdornment>
              ),
            }}
            sx={{
              width: { xs: '100%', sm: '400px', md: '500px' },
              '& .MuiOutlinedInput-root': {
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                color: '#ffffff',
                height: '40px',
                '& fieldset': {
                  borderColor: 'rgba(255, 255, 255, 0.2)',
                },
                '&:hover fieldset': {
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#e53935',
                },
              },
              '& .MuiInputBase-input': {
                py: 1,
                fontSize: '0.9rem',
              },
              '& .MuiInputBase-input::placeholder': {
                color: 'rgba(255, 255, 255, 0.5)',
                opacity: 1,
              },
            }}
          />
        </Box>

        {/* Results Summary */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="body1" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
            Used Cars for Sale:{' '}
            <span style={{ color: '#ffffff', fontWeight: 600 }}>
              {filteredCars.length} results
            </span>
          </Typography>
          <Button
            variant="outlined"
            sx={{
              textTransform: 'none',
              borderColor: 'rgba(255, 255, 255, 0.3)',
              color: '#ffffff',
              '&:hover': {
                borderColor: 'rgba(255, 255, 255, 0.5)',
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
              },
            }}
          >
            ↑↓ Sort
          </Button>
        </Box>

        {/* Cards Grid */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)',
              lg: 'repeat(4, 1fr)',
            },
            gap: 3,
          }}
        >
          {filteredCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </Box>

        {/* No Results Message */}
        {filteredCars.length === 0 && (
          <Box
            sx={{
              textAlign: 'center',
              py: 8,
              color: 'rgba(255, 255, 255, 0.5)',
            }}
          >
            <Typography variant="h6">No cars found matching "{searchTerm}"</Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
              Try adjusting your search terms
            </Typography>
          </Box>
        )}
      </Box>
    </Layout>
  )
}

export default App
