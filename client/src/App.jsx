import { Route, Routes } from "react-router-dom";
import { Navbar } from "./components/Navbar.jsx";
import { ProtectedRoute } from "./components/ProtectedRoute.jsx";
import { Chatbot } from "./pages/Chatbot.jsx";
import { Dashboard } from "./pages/Dashboard.jsx";
import { Home } from "./pages/Home.jsx";
import { Login } from "./pages/Login.jsx";
import { ProfileSetup } from "./pages/ProfileSetup.jsx";
import { Remedies } from "./pages/Remedies.jsx";
import { Signup } from "./pages/Signup.jsx";

const App = () => {
  return (
    <div className="min-h-screen bg-sand text-earth">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/profile-setup"
          element={
            <ProtectedRoute>
              <ProfileSetup />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/remedies" element={<Remedies />} />
        <Route path="/chatbot" element={<Chatbot />} />
      </Routes>
    </div>
  );
};

export default App;
