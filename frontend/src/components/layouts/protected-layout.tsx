import { useAuth } from "@/hooks/use-auth";
import { Navigate, Outlet } from "react-router-dom";
import { Navbar } from "../common/navbar";
import { Loader2, Plus } from "lucide-react";
import CreatePost from "../posts/postRalated/create-post";
import { Dialog, DialogContent, DialogTrigger } from "../ui/dialog";

const ProtectedLayout = () => {
  const { session } = useAuth();

  console.log(session);

  if (session.isLoading === true) {
    return (
      <div className="fixed top-0 left-0 h-screen w-full flex items-center justify-center">
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  if (!session.user && session.isLoading === false) {
    return <Navigate to={"/login"} />;
  }

  return (
    <div>
      <div className="flex items-center justify-between px-4 border-b-2">
        <Navbar />
        <Dialog>
          <DialogTrigger>
            <Plus className="cursor-pointer" />
          </DialogTrigger>
          <DialogContent className="w-full">
            <CreatePost />
          </DialogContent>
        </Dialog>
        {/* <Plus onClick={CreatePost} className="cursor-pointer" /> */}
      </div>
      <Outlet />
    </div>
  );
};

export default ProtectedLayout;
