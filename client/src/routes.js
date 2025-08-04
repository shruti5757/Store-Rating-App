import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomeDashboard from "./pages/HomeDashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import DashboardAdmin from "./pages/DashboardAdmin";
import DashboardUser from "./pages/DashboardUser";
import DashboardOwner from "./pages/DashboardOwner";
import StoreList from "./pages/StoreList";
import UpdatePassword from "./pages/UpdatePassword";

export default function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomeDashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<DashboardAdmin />} />
        <Route path="/user" element={<DashboardUser />} />
        <Route path="/owner" element={<DashboardOwner />} />
        <Route path="/stores" element={<StoreList />} />
        <Route path="/update-password" element={<UpdatePassword />} />
      </Routes>
    </Router>
  );
}
