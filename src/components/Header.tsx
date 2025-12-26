import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { AppBar, Toolbar, Typography, Button, Box, Container } from '@mui/material';
import ConfirmationNumberOutlinedIcon from '@mui/icons-material/ConfirmationNumberOutlined';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import PeopleOutlinedIcon from '@mui/icons-material/PeopleOutlined';
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined';
import LoginOutlinedIcon from '@mui/icons-material/LoginOutlined';
import PersonAddOutlinedIcon from '@mui/icons-material/PersonAddOutlined';

export default function Header() {
  const auth = useAuth();
  const role = auth?.state.user?.role;
  const name = auth?.state.user?.name;
  const isLoggedIn = auth?.state.isLoggedIn;
  
  return (
    <AppBar position="static" sx={{ bgcolor: '#1976d2' }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ minHeight: 64 }}>
          <ConfirmationNumberOutlinedIcon sx={{ mr: 1, fontSize: 32 }} />
          <Typography
            variant="h6"
            component={Link}
            to="/dashboard"
            sx={{
              flexGrow: 1,
              fontWeight: 700,
              color: 'inherit',
              textDecoration: 'none',
              fontSize: '1.4rem',
              '&:hover': { opacity: 0.9 }
            }}
          >
            Helpdesk System
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            {isLoggedIn ? (
              <>
                <Typography variant="body1" sx={{ mr: 2, fontWeight: 500 }}>
                  Hello, {name}
                </Typography>
                {console.log(role)}
                
                <Button 
                  color="inherit" 
                  component={Link} 
                  to="/dashboard"
                  startIcon={<DashboardOutlinedIcon />}
                  sx={{ fontWeight: 500 }}
                >
                  Dashboard
                </Button>
                
                <Button 
                  color="inherit" 
                  component={Link} 
                  to="/tickets"
                  startIcon={<ConfirmationNumberOutlinedIcon />}
                  sx={{ fontWeight: 500 }}
                >
                  Tickets
                </Button>
                
                {role === "customer" && (
                  <Button 
                    color="inherit" 
                    component={Link} 
                    to="/tickets/new"
                    startIcon={<AddCircleOutlineIcon />}
                    sx={{ fontWeight: 500 }}
                  >
                    New Ticket
                  </Button>
                )}
                
                {role === "admin" && (
                  <Button 
                    color="inherit" 
                    component={Link} 
                    to="/users"
                    startIcon={<PeopleOutlinedIcon />}
                    sx={{ fontWeight: 500 }}
                  >
                    Users
                  </Button>
                )}
                
                <Button 
                  color="inherit" 
                  component={Link} 
                  to="/logout"
                  startIcon={<LogoutOutlinedIcon />}
                  sx={{ fontWeight: 500 }}
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button 
                  color="inherit" 
                  component={Link} 
                  to="/login"
                  startIcon={<LoginOutlinedIcon />}
                  sx={{ fontWeight: 500 }}
                >
                  Login
                </Button>
                
                <Button 
                  color="inherit" 
                  component={Link} 
                  to="/register"
                  startIcon={<PersonAddOutlinedIcon />}
                  sx={{ fontWeight: 500 }}
                >
                  Register
                </Button>
              </>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}