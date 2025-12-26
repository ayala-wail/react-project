// User interface
export interface User {
  id: number;
  role: string;
  name: string;
  email: string;
}

// Status interface
export interface Status {
  id: number;
  name: string;
}

// Priority interface
export interface Priority {
  id: number;
  name: string;
}

// Ticket interface
export interface Ticket {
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

// Comment interface
export interface Comment {
  id: number;
  ticket_id: number;
  author_id: number;
  author_name?: string;
  author_email?: string;
  content: string;
  created_at: string;
}

// Auth State
export interface AuthState {
  token: string;
  user: User | null;
  isLoggedIn: boolean;
  statuses: Status[];
}

// Auth Actions
export type AuthAction =
  | { type: 'LOGIN'; payload: { token: string; user: User } }
  | { type: 'LOGOUT' }
  | { type: 'SET_STATUSES'; payload: Status[] };
