import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";
import DashboardAdmin from "./DashboardAdmin";
import DashboardAgent from "./DashboardAgent";
import type { FunctionComponent } from "react";
import DashboardCustomer from "./DashboardCustomer";
import { Box, CircularProgress, Typography } from '@mui/material';

interface DashboardProps {}

const Dashboard: FunctionComponent<DashboardProps> = () => {
  const auth = useAuth();
  
  // If not logged in, redirect to login
  if (!auth?.state.isLoggedIn) {
    return <Navigate to="/login" replace />;
  }
  
  
  // If user data not loaded yet
  if (!auth?.state.user) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <CircularProgress size={60} />
      </Box>
    );
  }
  
  const role = auth.state.user.role;
    console.log(role);

  // Route to appropriate dashboard based on role
  if (role === "customer") return <DashboardCustomer />;
  if (role === "admin") return <DashboardAdmin />;
  if (role === "agent") return <DashboardAgent />;
  
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', p: 4 }}>
      <Box sx={{ textAlign: 'center' }}>
        <Typography variant="h6" color="error">Unknown role. Please contact administrator.</Typography>
      </Box>
    </Box>
  );
}

export default Dashboard;