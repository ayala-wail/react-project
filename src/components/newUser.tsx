
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useForm, type SubmitHandler } from "react-hook-form";
import axios from "axios";
import { useNavigate } from 'react-router-dom';
import { Container, Card, CardContent, Typography, TextField, Select, MenuItem, FormControl, InputLabel, Button, Box, Alert, CircularProgress } from '@mui/material';
import PersonAddOutlinedIcon from '@mui/icons-material/PersonAddOutlined';
import Swal from 'sweetalert2';

interface NewUserProps{
}

type Inputs = {
  email: string;
  password: string;
  role: string;
  name: string;
}
export default function NewUser() {  
      const navigate = useNavigate();
  const auth = useAuth();
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
    
  if (!auth) {
    return <div>Error: Auth context not available</div>;
  }
  const{
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>({
    defaultValues: {
      email: '',
      password: '',
      role: '',
      name: ''
    }
  });
  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    setError('');
    setLoading(true);
    try {
        const response = await axios.post('http://localhost:4000/users', data, {
            headers: {
                Authorization: `Bearer ${auth.state.token}`
            }
        });
        
        console.log('User created successfully:', response.data);
        await Swal.fire({
            icon: 'success',
            title: 'User Created!',
            text: 'The new user has been created successfully.',
            confirmButtonColor: '#1976d2',
        });
        navigate('/users');
    }
    catch (error: any) {
        setError(error.response?.data?.message || 'User creation failed. Please check the details.');
        console.error('User creation failed:', error);
    }
    finally {
        setLoading(false);
    }
    };

    
    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Card sx={{ boxShadow: 3 }}>
                <CardContent sx={{ p: 4 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                        <PersonAddOutlinedIcon sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
                        <Typography variant="h4" component="h1" fontWeight="bold">
                            Create New User
                        </Typography>
                    </Box>
                    
                    {error && (
                        <Alert severity="error" sx={{ mb: 3 }}>
                            {error}
                        </Alert>
                    )}
                    
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <TextField
                            fullWidth
                            label="Name"
                            variant="outlined"
                            margin="normal"
                            {...register("name", { required: true })}
                            error={!!errors.name}
                            helperText={errors.name && "This field is required"}
                        />

                        <TextField
                            fullWidth
                            type="email"
                            label="Email"
                            variant="outlined"
                            margin="normal"
                            {...register("email", { required: true })}
                            error={!!errors.email}
                            helperText={errors.email && "This field is required"}
                        />
                        
                        <TextField
                            fullWidth
                            type="password"
                            label="Password"
                            variant="outlined"
                            margin="normal"
                            {...register("password", { required: true })}
                            error={!!errors.password}
                            helperText={errors.password && "This field is required"}
                        />
                        
                        <FormControl fullWidth margin="normal" error={!!errors.role}>
                            <InputLabel>Role</InputLabel>
                            <Select
                                label="Role"
                                defaultValue=""
                                {...register("role", { required: true })}
                            >
                                <MenuItem value="">Select role</MenuItem>
                                <MenuItem value="admin">Admin</MenuItem>
                                <MenuItem value="agent">Agent</MenuItem>
                                <MenuItem value="customer">Customer</MenuItem>
                            </Select>
                            {errors.role && (
                                <Typography variant="caption" color="error" sx={{ mt: 0.5 }}>
                                    This field is required
                                </Typography>
                            )}
                        </FormControl>
                        
                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            size="large"
                            disabled={loading}
                            startIcon={<PersonAddOutlinedIcon />}
                            sx={{ mt: 3, py: 1.5 }}
                        >
                            {loading ? <CircularProgress size={24} color="inherit" /> : 'Create User'}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </Container>
    );}
