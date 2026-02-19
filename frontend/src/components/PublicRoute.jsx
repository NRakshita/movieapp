import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function PublicRoute({ children }) {
  const { user, loading } = useAuth();

  // Show login/signup page immediately so it's visible; only redirect to home once we know user is logged in
  if (!loading && user) {
    return <Navigate to="/home" replace />;
  }

  return children;
}
