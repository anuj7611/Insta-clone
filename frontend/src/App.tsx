import { Route, Routes } from "react-router-dom";
import LoginPage from "./pages/auth/login";
import RegisterPage from "./pages/auth/register";
import { AuthProvider } from "./providers/auth-provider";
import UnprotectedLayout from "./components/layouts/unprotected-layout";
import ProtectedLayout from "./components/layouts/protected-layout";
import HomePage from "./pages/protected-pages/home";
import ReelsPage from "./pages/protected-pages/reels";
import MessagesPage from "./pages/protected-pages/messages";
import ExplorePage from "./pages/protected-pages/explore";
import ProfilePage from "./pages/protected-pages/profile";

const App = () => {
  return (
    <div>
      <AuthProvider>
        <Routes>
          <Route element={<UnprotectedLayout />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>

          <Route element={<ProtectedLayout />}>
            <Route path="/home" element={<HomePage />} />
            <Route path="/reels" element={<ReelsPage />} />
            <Route path="/messages" element={<MessagesPage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
        </Routes>
      </AuthProvider>
    </div>
  );
};

export default App;
