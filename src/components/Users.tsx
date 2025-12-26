import { useEffect, useState, type FunctionComponent } from "react";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import { Link } from "react-router-dom";
import { Container, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, Box, Chip } from '@mui/material';
import PeopleOutlinedIcon from '@mui/icons-material/PeopleOutlined';
import PersonAddOutlinedIcon from '@mui/icons-material/PersonAddOutlined';


interface UsersProps {


}
interface User {
    id: number;
    name: string;
    email: string;
    role: string;
    created_at: string;
}

const Users: FunctionComponent<UsersProps> = () => {
   const [users, setUsers] = useState<User[]>([]);
    const auth = useAuth() ;
    const token = auth?.state.token;
    console.log(token);



    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axios.get('http://localhost:4000/users', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                setUsers(response.data);
            } catch (error) {
                console.error("Error fetching users:", error);
            }
        };
        fetchUsers();
    }, []);


    
    
   return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <PeopleOutlinedIcon sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
                <Typography variant="h4" component="h1" fontWeight="bold">
                    Users Management
                </Typography>
            </Box>
            <Button
                variant="contained"
                startIcon={<PersonAddOutlinedIcon />}
                component={Link}
                to='/NewUser'
            >
                New User
            </Button>
        </Box>

        <TableContainer component={Paper} sx={{ boxShadow: 2 }}>
            <Table>
                <TableHead>
                    <TableRow sx={{ bgcolor: 'primary.main' }}>
                        <TableCell sx={{ fontWeight: 'bold', color: 'white' }}>ID</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', color: 'white' }}>Name</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', color: 'white' }}>Email</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', color: 'white' }}>Role</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', color: 'white' }}>Created At</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {users.map((user: User) => (
                        <TableRow key={user.id} hover>
                            <TableCell>{user.id}</TableCell>
                            <TableCell sx={{ fontWeight: 500 }}>{user.name}</TableCell>
                            <TableCell>{user.email}</TableCell>
                            <TableCell>
                                <Chip 
                                    label={user.role} 
                                    color={
                                        user.role === 'admin' ? 'error' : 
                                        user.role === 'agent' ? 'info' : 'default'
                                    }
                                    size="small"
                                />
                            </TableCell>
                            <TableCell>{new Date(user.created_at).toLocaleDateString()}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    </Container>
   );
}
export default Users;