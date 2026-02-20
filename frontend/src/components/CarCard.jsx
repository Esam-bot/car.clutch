import { 
  Card, 
  CardContent, 
  CardMedia,
  Typography, 
  Box, 
  Chip,
  Divider,
  Button,
  Grid
} from '@mui/material';
import { 
  Speed,
  LocalGasStation,
  Settings,
  CalendarToday,
  ColorLens
} from '@mui/icons-material';

const CarCard = ({ car }) => {
  // Handle both data structures
  const vehicle = car.vehicle || {
    year: car.car_model_year,
    make: car.car_make,
    model: car.car_model,
    trim: car.car_trim || '',
    mileage: car.car_mileage || 0,
    color: car.car_color || 'N/A',
    fuelType: car.car_fuelType || 'Gasoline',
    transmission: car.car_transmission || 'Automatic',
    engine: car.car_engine || 'Standard',
    drivetrain: car.car_drivetrain || 'FWD'
  };

  const pricing = car.pricing || {
    salePrice: car.car_price,
    originalPrice: car.car_originalPrice || car.car_price * 1.1,
    biweekly: car.car_biweekly || Math.round(car.car_price / 150),
    monthly: car.car_monthly || Math.round(car.car_price / 75),
    downPayment: car.car_downpayment
  };

  const features = car.features || (car.car_description ? [car.car_description] : []);
  const imageUrl = car.car_img || car.images?.main || 'https://images.unsplash.com/photo-1568844293986-ca40c05f9c9c?w=400';

  // Calculate biweekly if not provided
  const biweekly = pricing.biweekly || Math.round((pricing.salePrice - pricing.downPayment) / 150);
  const monthly = pricing.monthly || Math.round((pricing.salePrice - pricing.downPayment) / 75);

  return (
    <Card 
      sx={{ 
        backgroundColor: '#1a1a1a',
        borderRadius: '16px',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        transition: 'transform 0.2s, box-shadow 0.2s',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 12px 24px rgba(229, 57, 53, 0.2)',
          border: '1px solid rgba(229, 57, 53, 0.3)',
        },
      }}
    >
      {/* Image Container with fixed aspect ratio */}
      <Box sx={{ 
        position: 'relative',
        width: '100%',
        pt: '56.25%', // 16:9 aspect ratio (9/16 = 0.5625)
        backgroundColor: '#2a2a2a',
        overflow: 'hidden',
        borderTopLeftRadius: '16px',
        borderTopRightRadius: '16px',
      }}>
        <Box
          component="img"
          src={imageUrl}
          alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1568844293986-ca40c05f9c9c?w=400';
          }}
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover', // This ensures the image covers the area without distortion
            objectPosition: 'center', // Centers the image
          }}
        />
      </Box>

      <CardContent sx={{ p: 2.5, flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Year and Make/Model */}
        <Box sx={{ mb: 1.5 }}>
          <Typography 
            variant="h6" 
            sx={{ 
              color: '#ffffff',
              fontWeight: 600,
              fontSize: '1.2rem',
              mb: 0.5,
              lineHeight: 1.2
            }}
          >
            {vehicle.year} {vehicle.make} {vehicle.model}
          </Typography>
          <Typography 
            variant="body2" 
            sx={{ 
              color: 'rgba(255, 255, 255, 0.6)',
              fontWeight: 500
            }}
          >
            {vehicle.trim}
          </Typography>
        </Box>

        {/* Specs Grid */}
        <Grid container spacing={1} sx={{ mb: 2 }}>
          <Grid item xs={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Speed sx={{ fontSize: 16, color: 'rgba(255, 255, 255, 0.5)' }} />
              <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                {vehicle.mileage.toLocaleString()} km
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <LocalGasStation sx={{ fontSize: 16, color: 'rgba(255, 255, 255, 0.5)' }} />
              <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                {vehicle.fuelType}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Settings sx={{ fontSize: 16, color: 'rgba(255, 255, 255, 0.5)' }} />
              <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                {vehicle.transmission}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <ColorLens sx={{ fontSize: 16, color: 'rgba(255, 255, 255, 0.5)' }} />
              <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                {vehicle.color}
              </Typography>
            </Box>
          </Grid>
        </Grid>

        {/* Price */}
        <Box sx={{ mb: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
            <Typography 
              variant="h5" 
              sx={{ 
                color: '#e53935',
                fontWeight: 700,
                fontSize: '1.6rem',
                lineHeight: 1.2
              }}
            >
              ${pricing.salePrice.toLocaleString()}
            </Typography>
            {pricing.originalPrice > pricing.salePrice && (
              <Typography 
                variant="body2" 
                sx={{ 
                  color: 'rgba(255, 255, 255, 0.4)',
                  textDecoration: 'line-through'
                }}
              >
                ${pricing.originalPrice.toLocaleString()}
              </Typography>
            )}
          </Box>
        </Box>

        {/* Payment Info */}
        <Box sx={{ mb: 2 }}>
          <Typography 
            variant="body1" 
            sx={{ 
              color: '#ffffff',
              fontWeight: 500
            }}
          >
            ${biweekly}/biweekly 
            <Typography 
              component="span" 
              sx={{ 
                color: 'rgba(255, 255, 255, 0.5)', 
                ml: 1,
                fontSize: '0.9rem'
              }}
            >
              ${pricing.downPayment > 0 ? `${pricing.downPayment} down` : '$0 down'}
            </Typography>
          </Typography>
        </Box>

        {/* Features */}
        <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 2 }}>
          {features.slice(0, 4).map((feature, index) => (
            <Chip
              key={index}
              label={feature.length > 20 ? feature.substring(0, 20) + '...' : feature}
              size="small"
              sx={{
                backgroundColor: 'rgba(229, 57, 53, 0.1)',
                color: '#e53935',
                border: '1px solid rgba(229, 57, 53, 0.2)',
                fontSize: '0.7rem',
                height: '24px',
                '&:hover': {
                  backgroundColor: 'rgba(229, 57, 53, 0.2)',
                },
              }}
            />
          ))}
        </Box>

        <Divider sx={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', my: 1.5 }} />

        {/* Fine Print */}
        <Typography 
          variant="caption" 
          sx={{ 
            color: 'rgba(255, 255, 255, 0.3)',
            display: 'block',
            mb: 1.5,
            fontSize: '0.65rem'
          }}
        >
          Excl. HST & Licensing; Incl. OMVIC Fee
        </Typography>

        {/* Action Button */}
        <Button 
          fullWidth
          variant="contained"
          sx={{
            backgroundColor: '#e53935',
            color: '#ffffff',
            textTransform: 'none',
            borderRadius: '8px',
            py: 1,
            mt: 'auto',
            '&:hover': {
              backgroundColor: '#f44336',
            },
          }}
        >
          View Details
        </Button>
      </CardContent>
    </Card>
  );
};

export default CarCard;