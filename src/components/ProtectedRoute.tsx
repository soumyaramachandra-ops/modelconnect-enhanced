import { Navigate, useLocation } from "react-router-dom";
import { useAuth, AppRole } from "@/contexts/AuthContext";
import { Loader2 } from "lucide-react";

interface Props {
  children: React.ReactNode;
  roles?: AppRole[];
}

const getHomeForRole = (role?: AppRole) => {
  if (role === "client") return "/client-portal";
  return "/learn";
};

export const ProtectedRoute = ({ children, roles: required }: Props) => {
  const { user, roles, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-primary-deep" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (required && required.length && !required.some((r) => roles.includes(r))) {
    return <Navigate to={getHomeForRole(user.role)} replace />;
  }

  return <>{children}</>;
};
