import type { FunctionComponent } from "react";
import { Link } from "react-router-dom";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Select, MenuItem, FormControl, Chip, Button } from '@mui/material';
import ChatOutlinedIcon from '@mui/icons-material/ChatOutlined';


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

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  created_at: string;
}

interface TicketTableProps {
    allagents: User[];
    allTickets: Ticket[];
    onAssign: (ticketId: number, agentId: number) => void;
}

export const TicketTable: FunctionComponent<TicketTableProps> = ({ allagents, allTickets, onAssign }) => {

    return (
    <Paper sx={{ boxShadow: 2, overflow: 'hidden' }}>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: 'primary.main' }}>
              <TableCell sx={{ fontWeight: 'bold', color: 'white' }}>ID</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: 'white' }}>נושא</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: 'white' }}>סטטוס</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: 'white' }}>עדיפות</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: 'white' }}>הקצאה (Agent)</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: 'white' }}>תגובות</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {allTickets.map((ticket) => (
              <TableRow key={ticket.id} hover>
                <TableCell>{ticket.id}</TableCell>
                <TableCell sx={{ fontWeight: 500 }}>{ticket.subject}</TableCell>
                <TableCell>
                  <Chip 
                    label={ticket.status_name} 
                    color={
                      ticket.status_name === 'Closed' || ticket.status_name === 'Resolved' 
                        ? 'success' 
                        : ticket.status_name === 'Open' 
                        ? 'info' 
                        : 'warning'
                    }
                    size="small"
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
                <TableCell>
                  <FormControl size="small" sx={{ minWidth: 150 }}>
                    <Select
                      value={ticket.assigned_to || ""}
                      onChange={(e) => onAssign(ticket.id, Number(e.target.value))}
                      displayEmpty
                    >
                      <MenuItem value="">— בחר מזכיר —</MenuItem>
                      {allagents.map((agent) => (
                        <MenuItem key={agent.id} value={agent.id}>
                          {agent.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </TableCell>
                <TableCell>
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<ChatOutlinedIcon />}
                    component={Link}
                    to={`/tickets/${ticket.id}`}
                  >
                    תגובות
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
    );
}

export default TicketTable;