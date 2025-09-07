import { Navigate } from "react-router-dom";
import { useAuth } from "../context/useAuth.js";

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }
  return user ? children : <Navigate to={"/login"} />;
};

export default PrivateRoute;
