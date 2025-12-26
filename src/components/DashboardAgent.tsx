import { useEffect, useState, type FunctionComponent } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import StatusSelector from "./StatusSelector";
import { Container, Typography, Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, Chip, CircularProgress } from '@mui/material';
import SupportAgentOutlinedIcon from '@mui/icons-material/SupportAgentOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';

interface Ticket {
  id: number;
  subject: string;
  description: string;
  status_id: number | null;
  priority_id: number | null;
  status_name: string | null;
  priority_name: string | null;
  created_by: number;
  assigned_to: number | null;
  created_at: string;
  updated_at: string | null;
}

interface DashboardProps {}

const DashboardAgent: FunctionComponent<DashboardProps> = () => {
  const auth = useAuth();
  const navigate = useNavigate();
  const token = auth?.state.token;
  const userId = auth?.state.user?.id;
  const name = auth?.state.user?.name;
  
  const [myTickets, setMyTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyTickets = async () => {
      if (!token) return;
      
      try {
        const response = await fetch('http://localhost:4000/tickets', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        const data = await response.json();
        
        // Filter tickets assigned to this agent
        const assignedToMe = data.filter((ticket: Ticket) => ticket.assigned_to === userId);
        setMyTickets(assignedToMe);
      } catch (error) {
        console.error("Error fetching tickets:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMyTickets();
  }, [token, userId]);

  const handleStatusUpdate = (ticketId: number, newStatusId: number) => {
    // Update local state after status change
    setMyTickets(prevTickets =>
      prevTickets.map(t => t.id === ticketId ? { ...t, status_id: newStatusId } : t)
    );
  };

  if (loading) {
    return (
      <Container maxWidth="xl" sx={{ py: 4, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
        <SupportAgentOutlinedIcon sx={{ fontSize: 40, color: 'info.main' }} />
        <Box>
          <Typography variant="h4" component="h1" fontWeight="bold">
            Agent Dashboard - Welcome {name}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            View and manage your assigned support tickets
          </Typography>
        </Box>
      </Box>
      
      <Paper sx={{ p: 3, boxShadow: 2 }}>
        <Typography variant="h6" component="h3" fontWeight="bold" gutterBottom sx={{ mb: 3 }}>
          My Assigned Tickets ({myTickets.length})
        </Typography>
        
        {myTickets.length === 0 ? (
          <Typography color="text.secondary">No tickets assigned to you yet.</Typography>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: 'grey.50' }}>
                  <TableCell sx={{ fontWeight: 'bold' }}>ID</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Subject</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Priority</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Created</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {myTickets.map(ticket => (
                  <TableRow key={ticket.id} hover>
                    <TableCell>{ticket.id}</TableCell>
                    <TableCell>{ticket.subject}</TableCell>
                    <TableCell>
                      <StatusSelector 
                        ticketId={ticket.id}
                        currentStatusId={ticket.status_id || undefined}
                        onupdateStatus={handleStatusUpdate}
                      />
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={ticket.priority_name} 
                        color={
                          ticket.priority_name === 'High' ? 'error' : 
                          ticket.priority_name === 'Medium' ? 'warning' : 'default'
                        }
                        size="small"
                      />
                    </TableCell>
                    <TableCell>{new Date(ticket.created_at).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Button 
                        variant="outlined" 
                        size="small"
                        startIcon={<VisibilityOutlinedIcon />}
                        onClick={() => navigate(`/tickets/${ticket.id}`)}
                      >
                        View Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>
    </Container>
  );
}

export default DashboardAgent;