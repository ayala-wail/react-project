import { useState, type FunctionComponent } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { TextField, Button, Box } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
interface CommentAddProps {
    onCommentAdded: () => void;
}
export const CommentAdd: FunctionComponent<CommentAddProps> = ({ onCommentAdded }) => {

const [content, setContent] = useState("");
    const { ticketId } = useParams();
    const auth = useAuth();
    const token = auth?.state.token;
console.log(token);

const handleSubmit = async (e: React.FormEvent) => {
console.log("The token being sent is:", token);
    e.preventDefault();
    try {
        const response = await fetch(`http://localhost:4000/tickets/${ticketId}/comments`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`, // הוסף את הטוקן אם נדרש
            },
            body: JSON.stringify({ content }),
        });
        if (!response.ok) {
            throw new Error("Failed to add comment");
        }
        setContent("");
        onCommentAdded();
    } catch (error) {
        console.error("Error adding comment:", error);
    }


}


    return (
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
            <TextField
                fullWidth
                multiline
                rows={4}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Add a comment..."
                variant="outlined"
                required
                sx={{ mb: 2 }}
            />
            <Button 
                type="submit" 
                variant="contained" 
                endIcon={<SendIcon />}
            >
                Add Comment
            </Button>
        </Box>
    );

}
export default CommentAdd;