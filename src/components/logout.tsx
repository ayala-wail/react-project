import { useEffect, type FunctionComponent } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Box, CircularProgress, Typography } from '@mui/material';
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined';

interface LogoutProps {}

const Logout: FunctionComponent<LogoutProps> = () => {
    const navigate = useNavigate();
    const auth = useAuth();
    
    if (!auth) {
        return <div>Error: Auth context not available</div>;
    }
    
    const { logout } = auth;
    
    useEffect(() => {
        logout();
        navigate('/login');
    }, [logout, navigate]);
    
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
            <LogoutOutlinedIcon sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
            <Typography variant="h5" gutterBottom>
                Logging out...
            </Typography>
            <CircularProgress sx={{ mt: 2 }} />
        </Box>
    );
}

export default Logout;