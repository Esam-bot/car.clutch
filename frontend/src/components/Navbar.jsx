import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  Button,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
  Link,
  Container,
} from '@mui/material';
import {
  Menu as MenuIcon,
  KeyboardArrowDown,
  DirectionsCar,
} from '@mui/icons-material';
import { useState } from 'react';

const Navbar = ({ handleDrawerToggle, sidebarOpen }) => {
  const [financingAnchor, setFinancingAnchor] = useState(null);
  const [moreAnchor, setMoreAnchor] = useState(null);
  const [loginOpen, setLoginOpen] = useState(false);

  const handleFinancingClick = (event) => {
    setFinancingAnchor(event.currentTarget);
  };

  const handleMoreClick = (event) => {
    setMoreAnchor(event.currentTarget);
  };

  const handleClose = () => {
    setFinancingAnchor(null);
    setMoreAnchor(null);
  };

  const handleLoginClick = () => {
    setLoginOpen(true);
  };

  const handleLoginClose = () => {
    setLoginOpen(false);
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          backgroundColor: 'rgba(26, 26, 26, 0.95)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          zIndex: (theme) => theme.zIndex.drawer + 1,
        }}
      >
        <Container maxWidth="xl">
          <Toolbar 
            disableGutters
            sx={{ 
              minHeight: { xs: '64px', md: '72px' },
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            {/* Left section - Menu and Logo */}
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: { xs: 1, sm: 2 },
              flex: { xs: 1, md: '0 1 auto' },
            }}>
              <IconButton
                color="inherit"
                aria-label="toggle sidebar"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ 
                  '&:hover': {
                    backgroundColor: 'rgba(229, 57, 53, 0.08)',
                  }
                }}
              >
                <MenuIcon />
              </IconButton>
              
              {/* Logo */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <DirectionsCar sx={{ color: '#e53935', fontSize: { xs: 28, sm: 32 } }} />
                <Typography
                  variant="h6"
                  component="div"
                  sx={{
                    fontWeight: 700,
                    fontSize: { xs: '1.2rem', sm: '1.4rem', md: '1.6rem' },
                    background: 'linear-gradient(135deg, #e53935 0%, #ff6b6b 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    letterSpacing: '-0.5px',
                  }}
                >
                  clutch
                </Typography>
              </Box>
            </Box>

            {/* Center section - Navigation Links */}
            <Box sx={{ 
              display: { xs: 'none', md: 'flex' }, 
              gap: 1,
              alignItems: 'center',
              justifyContent: 'center',
              flex: 1,
            }}>
              <Button
                color="inherit"
                sx={{
                  textTransform: 'none',
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  px: 2,
                  py: 1,
                  borderRadius: '20px',
                  whiteSpace: 'nowrap',
                  '&:hover': {
                    backgroundColor: 'rgba(229, 57, 53, 0.08)',
                    color: '#e53935',
                  },
                }}
              >
                Shop Cars
              </Button>
              <Button
                color="inherit"
                sx={{
                  textTransform: 'none',
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  px: 2,
                  py: 1,
                  borderRadius: '20px',
                  whiteSpace: 'nowrap',
                  '&:hover': {
                    backgroundColor: 'rgba(229, 57, 53, 0.08)',
                    color: '#e53935',
                  },
                }}
              >
                Sell or Trade
              </Button>
              <Button
                color="inherit"
                endIcon={<KeyboardArrowDown />}
                onClick={handleFinancingClick}
                sx={{
                  textTransform: 'none',
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  px: 2,
                  py: 1,
                  borderRadius: '20px',
                  whiteSpace: 'nowrap',
                  '&:hover': {
                    backgroundColor: 'rgba(229, 57, 53, 0.08)',
                    color: '#e53935',
                  },
                }}
              >
                Financing
              </Button>
              <Button
                color="inherit"
                endIcon={<KeyboardArrowDown />}
                onClick={handleMoreClick}
                sx={{
                  textTransform: 'none',
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  px: 2,
                  py: 1,
                  borderRadius: '20px',
                  whiteSpace: 'nowrap',
                  '&:hover': {
                    backgroundColor: 'rgba(229, 57, 53, 0.08)',
                    color: '#e53935',
                  },
                }}
              >
                More
              </Button>
            </Box>

            {/* Right section - Sign In */}
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'flex-end',
              flex: { xs: 1, md: '0 1 auto' },
            }}>
              <Link
                component="button"
                variant="body2"
                onClick={handleLoginClick}
                sx={{
                  textTransform: 'none',
                  color: '#ffffff',
                  textDecoration: 'none',
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  cursor: 'pointer',
                  px: 2,
                  py: 1,
                  borderRadius: '20px',
                  whiteSpace: 'nowrap',
                  '&:hover': {
                    backgroundColor: 'rgba(229, 57, 53, 0.08)',
                    color: '#e53935',
                  },
                }}
              >
                Sign In
              </Link>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Menus */}
      <Menu
        anchorEl={financingAnchor}
        open={Boolean(financingAnchor)}
        onClose={handleClose}
        sx={{
          '& .MuiPaper-root': {
            backgroundColor: '#1a1a1a',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '12px',
            mt: 1,
          },
        }}
      >
        <MenuItem onClick={handleClose} sx={{ color: '#ffffff', '&:hover': { backgroundColor: 'rgba(229, 57, 53, 0.08)' } }}>Auto Loans</MenuItem>
        <MenuItem onClick={handleClose} sx={{ color: '#ffffff', '&:hover': { backgroundColor: 'rgba(229, 57, 53, 0.08)' } }}>Payment Calculator</MenuItem>
        <MenuItem onClick={handleClose} sx={{ color: '#ffffff', '&:hover': { backgroundColor: 'rgba(229, 57, 53, 0.08)' } }}>Pre-approval</MenuItem>
      </Menu>

      <Menu
        anchorEl={moreAnchor}
        open={Boolean(moreAnchor)}
        onClose={handleClose}
        sx={{
          '& .MuiPaper-root': {
            backgroundColor: '#1a1a1a',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '12px',
            mt: 1,
          },
        }}
      >
        <MenuItem onClick={handleClose} sx={{ color: '#ffffff', '&:hover': { backgroundColor: 'rgba(229, 57, 53, 0.08)' } }}>About</MenuItem>
        <MenuItem onClick={handleClose} sx={{ color: '#ffffff', '&:hover': { backgroundColor: 'rgba(229, 57, 53, 0.08)' } }}>How It Works</MenuItem>
        <MenuItem onClick={handleClose} sx={{ color: '#ffffff', '&:hover': { backgroundColor: 'rgba(229, 57, 53, 0.08)' } }}>FAQ</MenuItem>
        <MenuItem onClick={handleClose} sx={{ color: '#ffffff', '&:hover': { backgroundColor: 'rgba(229, 57, 53, 0.08)' } }}>Contact</MenuItem>
      </Menu>

      {/* Login Dialog */}
      <Dialog
        open={loginOpen}
        onClose={handleLoginClose}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: {
            backgroundColor: '#1a1a1a',
            borderRadius: 3,
            border: '1px solid rgba(255, 255, 255, 0.1)',
          },
        }}
      >
        <DialogTitle sx={{ color: '#ffffff', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
          Sign In
        </DialogTitle>
        <DialogContent sx={{ mt: 2 }}>
          <TextField
            autoFocus
            margin="dense"
            label="Email"
            type="email"
            fullWidth
            variant="outlined"
            sx={{
              '& .MuiOutlinedInput-root': {
                color: '#ffffff',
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
              '& .MuiInputLabel-root': {
                color: 'rgba(255, 255, 255, 0.5)',
              },
            }}
          />
          <TextField
            margin="dense"
            label="Password"
            type="password"
            fullWidth
            variant="outlined"
            sx={{
              mt: 2,
              '& .MuiOutlinedInput-root': {
                color: '#ffffff',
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
              '& .MuiInputLabel-root': {
                color: 'rgba(255, 255, 255, 0.5)',
              },
            }}
          />
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 0 }}>
          <Button 
            onClick={handleLoginClose}
            sx={{
              color: '#ffffff',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
              },
            }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            sx={{
              backgroundColor: '#e53935',
              '&:hover': {
                backgroundColor: '#f44336',
              },
            }}
          >
            Sign In
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default Navbar;
