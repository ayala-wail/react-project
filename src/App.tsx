import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Header from './components/Header'
import Login from './components/Login'
import Register from './components/Register'
import Dashboard from './components/Dashboard'
import TicketList from './components/TicketList'
import CreateTicket from './components/CreateTicket'
import TicketDetail from './components/TicketDetail'
import NewUser from './components/newUser'
import Logout from './components/logout'
import Users from './components/Users'
import { ThemeProvider, createTheme, CssBaseline, Box, Container, Typography, Button } from '@mui/material'
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline'

// Material-UI Theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#f5f5f5',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 700,
    },
    h5: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 500,
        },
      },
    },
  },
});

// Protected Route Component
function ProtectedRoute({ children, allowedRoles }: { children: React.ReactNode, allowedRoles?: string[] }) {
  const auth = useAuth();
  
  if (!auth?.state.isLoggedIn)//the user is not logged in
     {
    return <Navigate to="/login" replace />;//replace means
  }
const userRole = auth?.state.user?.role;
let hasPermission = userRole&&  allowedRoles?.includes(userRole);
if(!allowedRoles)
  hasPermission=true;

if (!hasPermission) {
  return <Navigate to="/dashboard" replace />;
}
  return <>{children}</>;
}

// 404 Page
function NotFound() {
  return (
    <Container maxWidth="sm">
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', textAlign: 'center' }}>
        <ErrorOutlineIcon sx={{ fontSize: 100, color: 'error.main', mb: 2 }} />
        <Typography variant="h3" component="h1" fontWeight="bold" gutterBottom>
          404
        </Typography>
        <Typography variant="h5" color="text.secondary" gutterBottom>
          Page Not Found
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          The page you are looking for does not exist.
        </Typography>
        <Button variant="contained" href="/dashboard" size="large">
          Go to Dashboard
        </Button>
      </Box>
    </Container>
  );
}

function App() {
  const auth = useAuth();
  
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Header />
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Protected Routes */}
  <Route 
  path="/dashboard" 
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  } 
/>
        
        <Route 
          path="/tickets" 
          element={
            <ProtectedRoute>
              <TicketList />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/tickets/:ticketId" 
          element={
            <ProtectedRoute >
              <TicketDetail />
            </ProtectedRoute>
          } 
        />
        <Route  path='/NewUser' element={
          <ProtectedRoute allowedRoles={['admin']}>
          <NewUser/>
          
          </ProtectedRoute>
          }></Route>
        {/* <Route 
          path="/TicketDetail/:ticketId" 
          element={
              <TicketDetail />
          } 
        /> */}
        <Route 
          path="/tickets/new" 
          element={
            <ProtectedRoute allowedRoles={['customer']}>
              <CreateTicket />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/users" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <Users />
            </ProtectedRoute>
          } 
        />
        
        <Route path="/logout" element={<Logout />} />
        
        {/* Default Routes */}
        <Route path="/" element={<Navigate to={auth?.state.isLoggedIn ? "/dashboard" : "/login"} replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </ThemeProvider>
  );
}

export default App;