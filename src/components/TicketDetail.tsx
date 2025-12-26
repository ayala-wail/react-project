
import { useEffect, useState, type FunctionComponent } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import AddComment from "./AddComment";
import { Comments } from "./Comments";
import { Container, Card, CardContent, Typography, Box, Divider, Button, Select, MenuItem, FormControl, InputLabel, Chip, Paper } from '@mui/material';
import ConfirmationNumberOutlinedIcon from '@mui/icons-material/ConfirmationNumberOutlined';
import CommentOutlinedIcon from '@mui/icons-material/CommentOutlined';
interface TicketDetailProps { }

interface Comment {
    id: number,
    ticket_id: number,
    author_id: number,
    content: string,
    author_name: string,
    author_email: string,
    created_at: string
}

interface Ticket {
    id: 0,
    subject: string,
    description: string,
    status_id: 0
    priority_id: number | null,
    status_name: string | null,
    priority_name: string | null,
    created_by: 0,
    assigned_to: number | null,
    created_at: string,
    updated_at: string | null
}

const TicketDetail: FunctionComponent<TicketDetailProps> = () => {
    const { ticketId } = useParams();
    console.log(ticketId);
    const auth = useAuth();
    if (!auth) {
        return <div>Error: Auth context not available</div>;
    }
    const { state, updateTicketStatus } = auth;
    const { statuses, user, token } = state;
    const [TicketDetail, setTicketDetail] = useState<Ticket>();
    const [comments, setComments] = useState<Comment[]>([]);
    const [showAddComment, setShowAddComment] = useState(false);
    const fetchComments = async () => {
        try {
            const response = await axios.get(`http://localhost:4000/tickets/${ticketId}/comments`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            console.log("Comments data:", response.data);
            setComments(response.data);
        } catch (error) {
            console.error("Error fetching comments:", error);
        }
    };

    useEffect(() => {
        fetchComments();

        const getTicketDetail = async () => {
            try {
                const response = await axios.get(`http://localhost:4000/tickets/${ticketId}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                console.log(response.data);
                setTicketDetail(response.data);
            } catch (error) {
                console.error("Error fetching ticket detail:", error);
            }

        }; getTicketDetail()
    }, []);
    const handleCommentAdded = () => {

        fetchComments();
    }
    console.log(statuses);
    
    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Card sx={{ mb: 3, boxShadow: 3 }}>
                <CardContent sx={{ p: 4 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                        <ConfirmationNumberOutlinedIcon sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
                        <Typography variant="h4" component="h1" fontWeight="bold">
                            Ticket Details
                        </Typography>
                    </Box>
                    
                    <Divider sx={{ mb: 3 }} />
                    
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                            Subject
                        </Typography>
                        <Typography variant="h6" gutterBottom>
                            {TicketDetail?.subject}
                        </Typography>
                    </Box>
                    
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                            Description
                        </Typography>
                        <Paper variant="outlined" sx={{ p: 2, bgcolor: 'grey.50' }}>
                            <Typography variant="body1">
                                {TicketDetail?.description}
                            </Typography>
                        </Paper>
                    </Box>
                    
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2, mb: 3 }}>
                        <Box>
                            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                                Status
                            </Typography>
                            <Chip 
                                label={TicketDetail?.status_name} 
                                color={
                                    TicketDetail?.status_name === 'Closed' || TicketDetail?.status_name === 'Resolved' 
                                        ? 'success' 
                                        : TicketDetail?.status_name === 'Open' 
                                        ? 'info' 
                                        : 'warning'
                                }
                            />
                        </Box>
                        
                        <Box>
                            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                                Priority
                            </Typography>
                            <Chip 
                                label={TicketDetail?.priority_name} 
                                color={
                                    TicketDetail?.priority_name === 'High' ? 'error' : 
                                    TicketDetail?.priority_name === 'Medium' ? 'warning' : 'default'
                                }
                            />
                        </Box>
                    </Box>
                    
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2, mb: 3 }}>
                        <Box>
                            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                                Created At
                            </Typography>
                            <Typography variant="body2">
                                {TicketDetail?.created_at && new Date(TicketDetail.created_at).toLocaleString()}
                            </Typography>
                        </Box>
                        
                        <Box>
                            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                                Updated At
                            </Typography>
                            <Typography variant="body2">
                                {TicketDetail?.updated_at ? new Date(TicketDetail.updated_at).toLocaleString() : 'N/A'}
                            </Typography>
                        </Box>
                    </Box>
                    
                    {(user?.role === 'admin' || user?.role === 'agent') && (
                        <Box sx={{ mt: 3, p: 2, bgcolor: 'grey.100', borderRadius: 1 }}>
                            <FormControl fullWidth>
                                <InputLabel>עדכן סטטוס</InputLabel>
                                <Select
                                    value={TicketDetail?.status_id || ''}
                                    label="עדכן סטטוס"
                                    onChange={(e) => {
                                        const newStatusId = Number(e.target.value);
                                        updateTicketStatus(Number(TicketDetail?.id), newStatusId);
                                    }}
                                >
                                    {statuses.map((s) => (
                                        <MenuItem key={s.id} value={s.id}>{s.name}</MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Box>
                    )}
                </CardContent>
            </Card>
            
            <Card sx={{ boxShadow: 3 }}>
                <CardContent sx={{ p: 4 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <CommentOutlinedIcon sx={{ fontSize: 32, color: 'primary.main', mr: 1 }} />
                            <Typography variant="h6" fontWeight="bold">
                                Comments
                            </Typography>
                        </Box>
                        <Button 
                            variant="contained" 
                            onClick={() => setShowAddComment(!showAddComment)}
                            startIcon={<CommentOutlinedIcon />}
                        >
                            {showAddComment ? 'Cancel' : 'Add Comment'}
                        </Button>
                    </Box>
                    
                    {showAddComment && (
                        <Box sx={{ mb: 3 }}>
                            <AddComment onCommentAdded={handleCommentAdded} />
                        </Box>
                    )}
                    
                    <Comments ticketId={Number(ticketId)} comments={comments} onCommentAdded={handleCommentAdded} modeShow="all" />
                </CardContent>
            </Card>
        </Container>
    );
}
export default TicketDetail;