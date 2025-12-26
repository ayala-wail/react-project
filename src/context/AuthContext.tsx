import { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import type { User, Status, AuthState, AuthAction } from '../types/types';

// Auth Reducer - manages all state changes
function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        token: action.payload.token,
        user: action.payload.user,
        isLoggedIn: true
      };
    
    case 'LOGOUT':
      return {
        ...state,
        token: '',
        user: null,
        isLoggedIn: false,
        statuses: []
      };
    
    case 'SET_STATUSES':
      return {
        ...state,
        statuses: action.payload
      };
    
    default:
      return state;
  }
}

// Initial state
const initialState: AuthState = {
  token: localStorage.getItem('token') || '',
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  isLoggedIn: !!localStorage.getItem('token'),
  statuses: []
};

interface AuthContextType {
  state: AuthState;
  login: (token: string, user: User) => void;
  logout: () => void;
  refreshStatuses: () => Promise<void>;
  updateTicketStatus: (ticketId: number, newStatusId: number) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Save token to localStorage whenever it changes
  useEffect(() => {
    if (state.token) {
      localStorage.setItem('token', state.token);
    } else {
      localStorage.removeItem('token');
    }
  }, [state.token]);

  // Save user to localStorage whenever it changes
  useEffect(() => {
    if (state.user) {
      localStorage.setItem('user', JSON.stringify(state.user));
    } else {
      localStorage.removeItem('user');
    }
  }, [state.user]);

  // Refresh statuses when token is available
  useEffect(() => {
    if (state.token) {
      refreshStatuses();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.token]);

  const login = useCallback((token: string, user: User) => {
    dispatch({ type: 'LOGIN', payload: { token, user } });
  }, []);

  const logout = useCallback(() => {
    dispatch({ type: 'LOGOUT' });
  }, []);

  const refreshStatuses = useCallback(async () => {
    if (!state.token) return;
    
    try {
      const response = await fetch('http://localhost:4000/statuses', {
        headers: {
          Authorization: `Bearer ${state.token}`,
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        dispatch({ type: 'SET_STATUSES', payload: data });
      }
    } catch (error) {
      console.error('Error fetching statuses:', error);
    }
  }, [state.token]);

  const updateTicketStatus = useCallback(async (ticketId: number, newStatusId: number) => {
    try {
      const response = await fetch(`http://localhost:4000/tickets/${ticketId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${state.token}`,
        },
        body: JSON.stringify({ status_id: newStatusId }),
      });

      if (response.ok) {
        console.log("Status updated successfully");
      }
    } catch (error) {
      console.error('Error updating status:', error);
    }
  }, [state.token]);

  return (
    <AuthContext.Provider 
      value={{ 
        state,
        login,
        logout,
        refreshStatuses,
        updateTicketStatus 
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}