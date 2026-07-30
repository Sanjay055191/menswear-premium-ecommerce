import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { isAdmin } from "../lib/api";

type Props = {
  children: React.ReactNode;
};

export default function AdminProtectedRoute({ children }: Props) {
  const { user, loading } = useAuth();
  console.log("User:", user);
console.log("Loading:", loading);

  const [checking, setChecking] = useState(true);
  const [admin, setAdmin] = useState(false);

  useEffect(() => {
    const checkAdmin = async () => {
      if (!user) {
        setChecking(false);
        return;
      }

      try {
        const result = await isAdmin(user.id);
        console.log("Is Admin:", result);
        setAdmin(result);
      } catch (err) {
        console.error(err);
      } finally {
        setChecking(false);
      }
    };

    if (!loading) {
      checkAdmin();
    }
  }, [user, loading]);

  if (loading || checking) {
    
    return (
      <div className="min-h-screen flex items-center justify-center">
        Checking permissions...
      </div>
    );
  }

  if (!user || !admin) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}