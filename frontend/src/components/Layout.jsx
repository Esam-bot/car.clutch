import { useState } from 'react';
import { Box, Toolbar, useMediaQuery, Container } from '@mui/material';
import { ThemeProvider, useTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from '../theme/theme';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const drawerWidth = 280;

const LayoutContent = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const muiTheme = useTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down('md'));
  const isTablet = useMediaQuery(muiTheme.breakpoints.between('md', 'lg'));

  const handleDrawerToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Calculate content width based on screen size
  const getContentMaxWidth = () => {
    if (isMobile) return '100%';
    if (isTablet) return '90%';
    return '1600px';
  };

  return (
    <>
      <CssBaseline />
      <Box sx={{ 
        display: 'flex', 
        flexDirection: 'column', 
        minHeight: '100vh', 
        backgroundColor: '#0a0a0a',
        width: '100%',
      }}>
        <Navbar handleDrawerToggle={handleDrawerToggle} sidebarOpen={sidebarOpen} />
        
        <Box sx={{ 
          display: 'flex', 
          flex: 1, 
          position: 'relative',
          width: '100%',
          justifyContent: 'center', // Center the content horizontally
        }}>
          {/* Sidebar Container - Fixed position relative to viewport */}
          <Box
            sx={{
              position: 'fixed',
              left: 0,
              top: 0,
              height: '100vh',
              width: sidebarOpen ? drawerWidth : 0,
              transition: 'width 0.3s',
              overflow: 'hidden',
              zIndex: 1200,
            }}
          >
            <Sidebar 
              open={sidebarOpen} 
              onClose={handleDrawerToggle} 
              isMobile={isMobile}
            />
          </Box>
          
          {/* Main Content Container */}
          <Box
            sx={{
              width: '100%',
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <Box
              component="main"
              sx={{
                width: '100%',
                maxWidth: getContentMaxWidth(),
                px: { xs: 2, sm: 3, md: 4 },
                py: 3,
                minHeight: '100vh',
                backgroundColor: '#0a0a0a',
                transition: 'margin-left 0.3s, width 0.3s',
                ml: { 
                  xs: 0, 
                  md: sidebarOpen ? `${drawerWidth}px` : 0 
                },
              }}
            >
              <Toolbar sx={{ minHeight: { xs: '64px', md: '72px' } }} />
              
              {/* Centered Content Container */}
              <Container 
                maxWidth={false}
                sx={{
                  mx: 'auto',
                  px: { xs: 0, sm: 1, md: 2 },
                }}
              >
                {children}
              </Container>
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
};

const Layout = ({ children }) => {
  return (
    <ThemeProvider theme={theme}>
      <LayoutContent>{children}</LayoutContent>
    </ThemeProvider>
  );
};

export default Layout;
