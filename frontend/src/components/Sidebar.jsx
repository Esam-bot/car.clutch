import { useState, useEffect } from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Box,
  Collapse,
  Typography,
  useMediaQuery,
} from '@mui/material';
import {
  KeyboardArrowDown,
  KeyboardArrowUp,
} from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';

const drawerWidth = 280;

const filterOptions = [
  'DEALS',
  'PRICE & PAYMENT',
  'MAKE & MODEL',
  'BODY TYPE',
  'YEAR',
  'MILEAGE (KM)',
  'FUEL TYPE',
  'FEATURES',
  'EXTERIOR COLOUR',
  'SEATS',
  'DRIVETRAIN',
  'TRANSMISSION',
  'CYLINDERS',
];

const Sidebar = ({ open, onClose, isMobile }) => {
  const [expandedItems, setExpandedItems] = useState({});
  const [sidebarHeight, setSidebarHeight] = useState('auto');
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const isMediumScreen = useMediaQuery(theme.breakpoints.between('sm', 'md'));

  const handleToggle = (item) => {
    setExpandedItems((prev) => ({
      ...prev,
      [item]: !prev[item],
    }));
  };

  // Calculate appropriate height based on screen size
  useEffect(() => {
    const calculateHeight = () => {
      const viewportHeight = window.innerHeight;
      
      if (isSmallScreen) {
        return viewportHeight - 16;
      } else if (isMediumScreen) {
        return Math.min(viewportHeight - 24, 700);
      } else {
        return Math.min(viewportHeight - 24, 800);
      }
    };

    setSidebarHeight(calculateHeight());

    const handleResize = () => {
      setSidebarHeight(calculateHeight());
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isSmallScreen, isMediumScreen]);

  const drawerContent = (
    <Box
      sx={{
        width: drawerWidth,
        height: sidebarHeight,
        maxHeight: sidebarHeight,
        backgroundColor: '#1a1a1a',
        borderRight: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '20px',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
        m: '12px',
        overflow: 'hidden',
        transition: 'height 0.3s ease',
      }}
    >
      {/* Results Count - Fixed at top */}
      <Box sx={{ 
        px: 3, 
        py: 2, 
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        flexShrink: 0,
      }}>
        <Typography
          sx={{
            fontSize: '0.9rem',
            color: 'rgba(255, 255, 255, 0.7)',
            mb: 0.5,
          }}
        >
          Used Cars for Sale: 0 results
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography
            sx={{
              fontSize: '1rem',
              fontWeight: 600,
              color: '#ffffff',
            }}
          >
            Filters
          </Typography>
          <Typography
            sx={{
              fontSize: '0.8rem',
              color: '#e53935',
              cursor: 'pointer',
              '&:hover': { textDecoration: 'underline' }
            }}
          >
            ↑↓ Sort
          </Typography>
        </Box>
      </Box>

      {/* Filter Options - Scrollable */}
      <Box 
        sx={{ 
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden',
          minHeight: 0,
          '&::-webkit-scrollbar': {
            width: '4px',
          },
          '&::-webkit-scrollbar-track': {
            background: 'rgba(255, 255, 255, 0.05)',
          },
          '&::-webkit-scrollbar-thumb': {
            background: 'rgba(255, 255, 255, 0.2)',
            borderRadius: '4px',
          },
          '&::-webkit-scrollbar-thumb:hover': {
            background: 'rgba(255, 255, 255, 0.3)',
          },
        }}
      >
        <List sx={{ p: 0 }}>
          {filterOptions.map((item) => (
            <Box key={item}>
              <ListItem
                disablePadding
                sx={{
                  borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
                }}
              >
                <ListItemButton
                  onClick={() => handleToggle(item)}
                  sx={{
                    py: 1.5,
                    px: 3,
                    '&:hover': {
                      backgroundColor: 'rgba(229, 57, 53, 0.08)',
                    },
                  }}
                >
                  <ListItemText
                    primary={item}
                    primaryTypographyProps={{
                      fontSize: '0.85rem',
                      fontWeight: 500,
                      color: expandedItems[item] ? '#e53935' : 'rgba(255, 255, 255, 0.9)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.3px',
                    }}
                  />
                  <Box sx={{ ml: 'auto' }}>
                    {expandedItems[item] ? (
                      <KeyboardArrowUp sx={{ color: '#e53935', fontSize: 20 }} />
                    ) : (
                      <KeyboardArrowDown sx={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: 20 }} />
                    )}
                  </Box>
                </ListItemButton>
              </ListItem>
              <Collapse in={expandedItems[item]} timeout="auto" unmountOnExit>
                <Box sx={{ 
                  px: 3, 
                  py: 1.5, 
                  backgroundColor: 'rgba(0, 0, 0, 0.3)',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
                }}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'rgba(255, 255, 255, 0.7)',
                      fontSize: '0.8rem',
                    }}
                  >
                    Filter options for {item} will appear here
                  </Typography>
                </Box>
              </Collapse>
            </Box>
          ))}
        </List>
      </Box>

      {/* Subtle gradient to indicate more content */}
      <Box
        sx={{
          position: 'relative',
          height: '4px',
          background: 'linear-gradient(90deg, transparent, rgba(229, 57, 53, 0.3), transparent)',
          opacity: 0.5,
          flexShrink: 0,
        }}
      />
    </Box>
  );

  if (isMobile) {
    return (
      <Drawer
        anchor="left"
        open={open}
        onClose={onClose}
        variant="temporary"
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: drawerWidth,
            backgroundColor: 'transparent',
            boxShadow: 'none',
            height: '100vh',
            top: 0,
            position: 'fixed',
            display: 'flex',
            alignItems: 'flex-start',
          },
        }}
      >
        {drawerContent}
      </Drawer>
    );
  }

  return (
    <Box
      sx={{
        width: drawerWidth,
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
        display: open ? 'block' : 'none',
      }}
    >
      {drawerContent}
    </Box>
  );
};

export default Sidebar;
