import { useState, useEffect, type FunctionComponent } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Container, Typography, Button, Box, Card, CardContent, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Chip, CircularProgress } from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import ConfirmationNumberOutlinedIcon from '@mui/icons-material/ConfirmationNumberOutlined';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

interface Ticket {
  id: number;
  subject: string;
  status_name: string;
  created_at: string;
}

interface DashboardProps {}

const DashboardCustomer: FunctionComponent<DashboardProps> = () => {
  const auth = useAuth();
  const navigate = useNavigate();
  const name = auth?.state.user?.name;
  const token = auth?.state.token;
  
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchMyTickets = async () => {
      try {
        const response = await fetch('http://localhost:4000/tickets', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        const data = await response.json();
        setTickets(data);
      } catch (error) {
        console.error("Error fetching tickets:", error);
      } finally {
        setLoading(false);
      }
    };
    
    if (token) {
      fetchMyTickets();
    }
  }, [token]);
  
  const inProgressTickets = tickets.filter(t => t.status_name === 'open' || t.status_name === 'open');
  const completedTickets = tickets.filter(t => t.status_name === 'closed' || t.status_name === 'resolved');
  
  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" fontWeight="bold" gutterBottom>
          Welcome {name}
        </Typography>
        <Typography variant="body1" color="text.secondary" gutterBottom>
          Manage your support tickets and track their progress
        </Typography>
      </Box>
      
      <Box sx={{ mb: 4, display: 'flex', gap: 2 }}>
        <Button 
          variant="contained" 
          onClick={() => navigate("/tickets/new")}
          startIcon={<AddCircleOutlineIcon />}
          size="large"
        >
          Create New Ticket
        </Button>
        <Button 
          variant="outlined" 
          onClick={() => navigate("/tickets")}
          startIcon={<ConfirmationNumberOutlinedIcon />}
          size="large"
        >
          View All My Tickets
        </Button>
      </Box>
      
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3, mb: 4 }}>
        <Card sx={{ height: '100%', boxShadow: 2 }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <PendingActionsIcon sx={{ fontSize: 32, color: 'warning.main', mr: 1 }} />
              <Typography variant="h6" component="h3" fontWeight="bold">
                In Progress ({inProgressTickets.length})
              </Typography>
            </Box>
            {loading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 3 }}>
                <CircularProgress />
              </Box>
            ) : (
              inProgressTickets.length > 0 ? (
                <Box component="ul" sx={{ pl: 2 }}>
                  {inProgressTickets.slice(0, 5).map(ticket => (
                    <Box component="li" key={ticket.id} sx={{ mb: 1 }}>
                      <Button
                        variant="text"
                        onClick={() => navigate(`/tickets/${ticket.id}`)}
                        sx={{ textAlign: 'left', justifyContent: 'flex-start' }}
                      >
                        {ticket.subject}
                      </Button>
                    </Box>
                  ))}
                </Box>
              ) : (
                <Typography color="text.secondary">No tickets in progress</Typography>
              )
            )}
          </CardContent>
        </Card>
        
        <Card sx={{ height: '100%', boxShadow: 2 }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <CheckCircleOutlineIcon sx={{ fontSize: 32, color: 'success.main', mr: 1 }} />
              <Typography variant="h6" component="h3" fontWeight="bold">
                Completed ({completedTickets.length})
              </Typography>
            </Box>
            {loading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 3 }}>
                <CircularProgress />
              </Box>
            ) : (
              completedTickets.length > 0 ? (
                <Box component="ul" sx={{ pl: 2 }}>
                  {completedTickets.slice(0, 5).map(ticket => (
                    <Box component="li" key={ticket.id} sx={{ mb: 1 }}>
                      <Button
                        variant="text"
                        onClick={() => navigate(`/tickets/${ticket.id}`)}
                        sx={{ textAlign: 'left', justifyContent: 'flex-start' }}
                      >
                        {ticket.subject}
                      </Button>
                    </Box>
                  ))}
                </Box>
              ) : (
                <Typography color="text.secondary">No completed tickets</Typography>
              )
            )}
          </CardContent>
        </Card>
      </Box>
      
      <Card sx={{ boxShadow: 2 }}>
        <CardContent>
          <Typography variant="h6" component="h3" fontWeight="bold" gutterBottom sx={{ mb: 3 }}>
            Recent Tickets
          </Typography>
          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
              <CircularProgress />
            </Box>
          ) : (
            tickets.length > 0 ? (
              <TableContainer component={Paper} variant="outlined">
                <Table>
                  <TableHead>
                    <TableRow sx={{ bgcolor: 'grey.50' }}>
                      <TableCell sx={{ fontWeight: 'bold' }}>Subject</TableCell>
                      <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                      <TableCell sx={{ fontWeight: 'bold' }}>Created</TableCell>
                      <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {tickets.slice(0, 5).map(ticket => (
                      <TableRow key={ticket.id} hover>
                        <TableCell>{ticket.subject}</TableCell>
                        <TableCell>
                          <Chip 
                            label={ticket.status_name} 
                            color={
                              ticket.status_name === 'Closed' || ticket.status_name === 'Resolved' 
                                ? 'success' 
                                : 'warning'
                            }
                            size="small"
                          />
                        </TableCell>
                        <TableCell>{new Date(ticket.created_at).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <Button 
                            variant="outlined" 
                            size="small"
                            onClick={() => navigate(`/tickets/${ticket.id}`)}
                          >
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            ) : (
              <Typography color="text.secondary">No tickets yet</Typography>
            )
          )}
        </CardContent>
      </Card>
    </Container>
  );
}

export default DashboardCustomer;