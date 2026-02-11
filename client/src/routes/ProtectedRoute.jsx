import { Navigate } from "react-router-dom";

// hook
import useUser from "../hooks/useUser";

export default function ProtectedRoute({ children }){
    const { user, loading } = useUser();

    if(loading) return null;

    if(!user) return <Navigate to="/" replace />;

    return children;
}

