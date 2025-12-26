import { useEffect, useState, type FunctionComponent } from "react";
import { useAuth } from "../context/AuthContext";
import TicketTable from "./TicketTable";
import { Container, Typography, Box } from '@mui/material';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
interface DashboardProps {}


interface Ticket{
id:number,
subject	:string,
description	:string,
status_id:    number|null,
priority_id	:number|null,
status_name	:string|null,
priority_name	:string|null,
created_by	:number,
assigned_to	:number|null,
created_at	:string,
updated_at	:string|null
}


interface User{
id:number,
name	:string,
email	:string,
role	:string,
created_at	:string
}


const DashboardAdmin: FunctionComponent<DashboardProps> = () => {
   const auth=useAuth();// get auth context from context all the data about user
    const token = auth?.state.token;

   console.log(token);
   


   const[allUsers,setAllUsers]=useState<User[]>([]);// need to get all agents from backend to show them in admin dashboard

const[allTickets,setAllTickets]=useState<Ticket[]>([]);// need to get all tickets from backend to show them in admin dashboard

   useEffect(()=>{
    const getAllUsers=async()=>{
        try{
            const response=await fetch('http://localhost:4000/users',{
                headers:{
                    Authorization:`Bearer ${token}`
                }
            });
            const data=await response.json();
            setAllUsers(data);
            console.log(data);
            
        }catch(error){
            console.error("Error fetching users:",error);
        }
    };
    

    const getAllTickets=async()=>{
        try{
            const response=await fetch('http://localhost:4000/tickets',{
                headers:{
                    Authorization:`Bearer ${token}`
                }
            });

            const data=await response.json();
               console.log(data);
            setAllTickets(data);
        }catch(error){
            console.error("Error fetching tickets:",error);
        }
    };

    if(token){
        getAllUsers();
        getAllTickets();
    }
   },[]);
   const agentsOnly = allUsers.filter(user => user.role === 'agent');
  console.log(agentsOnly);

  

// פונקציה לעדכון שרת כאשר המנהל משייך סוכן לטיקט
const handleAssign = async (ticketId: number, agentId: number) => {
    console.log(ticketId);
    
    try {
        
        const response = await fetch(`http://localhost:4000/tickets/${ticketId}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ assigned_to: agentId }),
        });
        if (!response.ok) {
            throw new Error("Failed to assign agent");
        }
        
        // רענון רשימת הטיקטים לאחר השיוך
        // const updatedTickets = await response.json();
        // setAllTickets(updatedTickets);
        // עדכון חכם: אנחנו לא מחליפים את כל המערך בתוצאה מהשרת,
            // אלא רק מעדכנים איבר אחד בתוך המערך הקיים.
            setAllTickets(prevTickets => 
                prevTickets.map(t => t.id === ticketId ? { ...t, assigned_to: agentId } : t)
            );
        console.log("Agent assigned successfully:");
    } catch (error) {
        console.error("Error assigning agent:", error);
    }
};

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
        <AdminPanelSettingsOutlinedIcon sx={{ fontSize: 40, color: 'primary.main' }} />
        <Box>
          <Typography variant="h4" component="h1" fontWeight="bold">
            Admin Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage all tickets and assign agents
          </Typography>
        </Box>
      </Box>
      <TicketTable allTickets={allTickets} allagents={agentsOnly} onAssign={handleAssign} />    
    </Container>
  );

}
export default DashboardAdmin;