import { Navigate } from "react-router-dom";

// hook
import useUser from "../hooks/useUser";

export default function PublicRoute({ children }){
    const { user, loading } = useUser();

    if(loading) return null;

    if(user) return <Navigate to="/home" replace />;

    return children;
}

