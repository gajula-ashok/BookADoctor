import { Routes, Route, Navigate, Outlet } from "react-router-dom";

import Home from "./pages/Home";
import First from "./pages/First";
import Login from "./pages/Login";
import Register from "./pages/Register";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Notification from "./pages/Notification";
import NotFound from "./user/NotFound"; 

// User Pages
import UserHome from "./user/UserHome";
import DoctorList from "./user/DoctorList";
import UserAppointment from "./user/UserAppointment";
import ApplyDoctor from "./user/ApplyDoctor";
import UserProfile from "./user/UserProfile";
import AddDocs from "./user/AddDocs";

// Admin Pages
import AdminHome from "./admin/AdminHome";
import AdminUsers from "./admin/AdminUsers";
import AdminDoctors from "./admin/AdminDoctors";
import AdminAppointments from "./admin/AdminAppointments";

// Protected Route Component
const ProtectedRoute = ({ role }) => {
  const user = JSON.parse(localStorage.getItem("user")); // example: { name: "John", role: "admin" }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (role && user.role !== role) {
    return <Navigate to="/Home" replace />; // redirect if wrong role
  }

  return <Outlet />;
};

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/First" element={<First />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />

      {/* Protected User Routes */}
      <Route element={<ProtectedRoute role="user" />}>
        <Route path="/userHome" element={<UserHome />} />
        <Route path="/doctors" element={<DoctorList />} />
        <Route path="/appointments" element={<UserAppointment />} />
        <Route path="/applyDoctor" element={<ApplyDoctor />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/add-docs" element={<AddDocs />} />
        <Route path="/notification" element={<Notification />} />
      </Route>

      {/* Protected Admin Routes */}
      <Route element={<ProtectedRoute role="admin" />}>
        <Route path="/adminHome" element={<AdminHome />} />
        <Route path="/adminUsers" element={<AdminUsers />} />
        <Route path="/adminDoctors" element={<AdminDoctors />} />
        <Route path="/adminAppointments" element={<AdminAppointments />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;