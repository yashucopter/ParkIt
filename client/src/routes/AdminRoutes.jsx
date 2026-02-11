import { Navigate } from "react-router-dom";

// hook
import useUser from "../hooks/useUser";

export default function AdminRoute({ children }){
    const { user, loading } = useUser();

    if(loading) return null;

    if(!user) return <Navigate to="/" replace />;
    if(user.acctype != "admin") return <Navigate to="/home" replace />;

    return children;
}

