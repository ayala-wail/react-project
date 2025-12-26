import axios from "axios";
import { useEffect, useState, type FunctionComponent } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import { Container, Typography, List, ListItem, ListItemText, ListItemButton, Box, CircularProgress, Paper } from '@mui/material';
import ConfirmationNumberOutlinedIcon from '@mui/icons-material/ConfirmationNumberOutlined';

type DashboardProps = {};

interface Ticket {
   id: number;
   subject: string;
   description: string;
   status_id: number;
   priority_id: number;
}
const TicketsList: FunctionComponent<DashboardProps> = () => {
   // הגדרת State עם מערך ריק כברירת מחדל
   const [tickets, setTickets] = useState<Ticket[]>([]);
   const auth = useAuth() ;
    const token = auth?.state.token;

   console.log(token);
   

   useEffect(() => {
      const allTickets = async () => {
         try {
            const response = await axios.get('http://localhost:4000/tickets', {
               headers: {
                  Authorization: `Bearer ${token}`
               }
            });
            
            // --- שלב הבדיקה: הדפסת הנתונים לקונסול ---
            console.log("Full Response from server:", response);
            console.log("Data received:", response.data);
            
            // בדיקה האם הנתונים הם אכן מערך לפני שמעדכנים את ה-State
            if (Array.isArray(response.data)) {
               setTickets(response.data);
            } else if (response.data && Array.isArray(response.data.tickets)) {
               // מקרה נפוץ שבו הנתונים עטופים באובייקט: { tickets: [...] }
               setTickets(response.data.tickets);
            } else {
               console.error("Received data is not an array. Check the structure in Console.");
               setTickets([]); // מאפס למערך ריק כדי למנוע קריסה
            }

         } catch (error) {
            console.error("Error fetching tickets:", error);
         }
      };
      allTickets();
   }, []);

   return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
         <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
            <ConfirmationNumberOutlinedIcon sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
            <Typography variant="h4" component="h1" fontWeight="bold">
               My Tickets
            </Typography>
         </Box>
         
         <Paper sx={{ boxShadow: 2 }}>
            {Array.isArray(tickets) && tickets.length > 0 ? (
               <List>
                  {tickets.map((ticket: any, index) => (
                     <ListItem 
                        key={ticket.id || Math.random()} 
                        disablePadding
                        divider={index < tickets.length - 1}
                     >
                        <ListItemButton component={Link} to={`/tickets/${ticket.id}`}>
                           <ListItemText 
                              primary={ticket.subject || "No Subject"}
                              secondary={`Ticket #${ticket.id}`}
                           />
                        </ListItemButton>
                     </ListItem>
                  ))}
               </List>
            ) : (
               <Box sx={{ p: 4, textAlign: 'center' }}>
                  {tickets.length === 0 ? (
                     <Typography color="text.secondary">No tickets found</Typography>
                  ) : (
                     <CircularProgress />
                  )}
               </Box>
            )}
         </Paper>
      </Container>
   );
};

export default TicketsList;