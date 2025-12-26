import { useEffect, useState, type FunctionComponent } from "react";
import axios from "axios";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Container, Card, CardContent, Typography, TextField, Select, MenuItem, FormControl, InputLabel, Button, Box, CircularProgress } from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import Swal from 'sweetalert2';

interface Priority {
    id: number,
    name: string
}

interface CreateTicketProps { }

const CreateTicket: FunctionComponent<CreateTicketProps> = () => {
    const auth = useAuth();// get auth context from context all the data about user
    const name = auth?.state.user?.name;
    const token = auth?.state.token;
    const navigate = useNavigate();
    const [priorities, setPriorities] = useState<Priority[]>([]);
    const [loading, setLoading] = useState(true);//to show loading state while fetching priorities
    const { register, handleSubmit, formState: { errors } } = useForm();
    const onSubmit = async (data: any) => {
        try {
            const newTicket = {
                subject: data.subject,
                description: data.description,
                priority_id: data.priority_id
            }

            await axios.post('http://localhost:4000/tickets', newTicket, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            console.log("Ticket created successfully:", newTicket);
            
            await Swal.fire({
                icon: 'success',
                title: 'Ticket Created!',
                text: 'Your support ticket has been created successfully.',
                confirmButtonColor: '#1976d2',
            });
            navigate('/tickets');
        } catch (error) {
            console.error("Error creating ticket:", error);
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Failed to create ticket. Please try again.',
                confirmButtonColor: '#d32f2f',
            });
        }
        console.log(data);
    };
    useEffect(() => {
        const getPriorities = async () => {
            try {
                // Replace this with your actual logic to get the token, e.g., from localStorage or context
                const priorities = await axios.get('http://localhost:4000/priorities', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                setPriorities(priorities.data);
                setLoading(false);
            } catch (error) {
                setLoading(false);
                console.error("Error fetching tickets:", error);
            }
        }; getPriorities();
    }, []);
    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Card sx={{ boxShadow: 3 }}>
                <CardContent sx={{ p: 4 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                        <AddCircleOutlineIcon sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
                        <Box>
                            <Typography variant="h4" component="h1" fontWeight="bold">
                                Create New Ticket
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Welcome {name}, submit your support request
                            </Typography>
                        </Box>
                    </Box>
                    
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <TextField
                            fullWidth
                            label="Subject"
                            variant="outlined"
                            margin="normal"
                            {...register('subject', { required: true })}
                            error={!!errors.subject}
                            helperText={errors.subject && "This field is required"}
                        />
                        
                        <TextField
                            fullWidth
                            label="Description"
                            variant="outlined"
                            margin="normal"
                            multiline
                            rows={6}
                            {...register('description', { required: true })}
                            error={!!errors.description}
                            helperText={errors.description && "This field is required"}
                        />
                        
                        <FormControl fullWidth margin="normal">
                            <InputLabel>עדיפות</InputLabel>
                            <Select
                                label="עדיפות"
                                defaultValue={priorities[0]?.id || ""}
                                {...register("priority_id")}
                            >
                                {loading ? (
                                    <MenuItem disabled>
                                        <CircularProgress size={20} />
                                    </MenuItem>
                                ) : (
                                    priorities.map((item) => (
                                        <MenuItem key={item.id} value={item.id}>
                                            {item.name}
                                        </MenuItem>
                                    ))
                                )}
                            </Select>
                        </FormControl>
                        
                        <Button
                            type="submit"
                            variant="contained"
                            size="large"
                            fullWidth
                            startIcon={<AddCircleOutlineIcon />}
                            sx={{ mt: 3, py: 1.5 }}
                        >
                            Create Ticket
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </Container>
    );
}
export default CreateTicket;