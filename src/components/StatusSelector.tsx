import type { FunctionComponent } from "react";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import { Select, MenuItem, FormControl } from '@mui/material';
interface StatusSelectorProps {


ticketId?:number;
currentStatusId?:number;
onupdateStatus?: (ticketId:number,statusId:number)=>void;


}
interface status {
    id: number;
    name: string;
}
const StatusSelector: FunctionComponent<StatusSelectorProps> = ({ticketId,currentStatusId,onupdateStatus}) => {
   
   const auth = useAuth();
   const statuses: status[] = auth?.state.statuses || [];
const handleStatusChange = async (e: any) => {
    const newStatusId = parseInt(e.target.value);
   try {
        await axios.patch(`http://localhost:4000/tickets/${ticketId}`, {
            status_id: newStatusId
        }, {
            headers: {
                Authorization: `Bearer ${auth?.state.token}`
            }
        });
        onupdateStatus?.(ticketId!,newStatusId);
   console.log("succed");
   
    }
    catch (error) {
        console.error("Error updating status:", error);
    }   
};

   return (
    <FormControl size="small" sx={{ minWidth: 150 }}>
      <Select value={currentStatusId || ''} onChange={handleStatusChange}>
        {statuses.map((s) => (
          <MenuItem key={s.id} value={s.id}>
            {s.name}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
   );
}
export default StatusSelector;