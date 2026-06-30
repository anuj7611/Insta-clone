import { useAuth } from "@/hooks/use-auth";
import { Navigate, Outlet } from "react-router-dom";
import { Loader2 } from "lucide-react";

const UnprotectedLayout = () => {
  const { session } = useAuth();

  console.log(session);

  if (!session.user && session.isLoading === true) {
    return (
      <div className="fixed top-0 left-0 h-screen w-full flex items-center justify-center">
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  if (session.user && session.isLoading === false) {
    return <Navigate to={"/home"} />;
  }

  return (
    <div>
      <Outlet />
    </div>
  );
};

export default UnprotectedLayout;
