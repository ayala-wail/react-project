import { type FunctionComponent } from "react";
import { Box, Card, CardContent, Typography, IconButton, Badge } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';

interface Comment {
    id: number,
    ticket_id: number,
    author_id: number,
    content: string,
    author_name: string,
    author_email: string,
    created_at: string
}
interface CommentsProps {
    comments: Comment[];
    onCommentAdded: () => void;
    buttonComment?:()=>void;
    ticketId: number;
    modeShow: 'table' | 'all' | 'admin';
}


export const Comments: FunctionComponent<CommentsProps> = ({ comments, modeShow, buttonComment }) => {

    if (modeShow === 'table') {
        return (
            <IconButton onClick={()=>{buttonComment?.()}} size="small">
                <Badge badgeContent={comments.length} color="primary">
                    <ChatBubbleOutlineIcon />
                </Badge>
            </IconButton>
        );
    }
    return (
        <Box>
            {comments.length === 0 ? (
                <Typography color="text.secondary" sx={{ py: 2 }}>No comments yet</Typography>
            ) : (
                comments.map((comment) => (
                    <Box key={comment.id}>
                        <Card variant="outlined" sx={{ mb: 2 }}>
                            <CardContent>
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                    <PersonIcon sx={{ mr: 1, color: 'primary.main' }} />
                                    <Typography variant="subtitle1" fontWeight="bold">
                                        {comment.author_name}
                                    </Typography>
                                </Box>
                                <Typography variant="body1" sx={{ mb: 2 }}>
                                    {comment.content}
                                </Typography>
                                <Box sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary' }}>
                                    <AccessTimeIcon sx={{ fontSize: 16, mr: 0.5 }} />
                                    <Typography variant="caption">
                                        {new Date(comment.created_at).toLocaleString()}
                                    </Typography>
                                </Box>
                            </CardContent>
                        </Card>
                    </Box>
                ))
            )}
        </Box>
    );
}

export default Comments;
