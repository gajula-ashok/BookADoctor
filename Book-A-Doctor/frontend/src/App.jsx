import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import AdminHome from "./admin/AdminHome";
import AdminUsers from "./admin/AdminUsers";
import AdminDoctors from "./admin/AdminDoctors";
import AdminAppointments from "./admin/AdminAppointments";

import ApplyDoctor from "./user/ApplyDoctor";
import DoctorList from "./user/DoctorList";
import UserHome from "./user/UserHome";
import UserAppointment from "./user/UserAppointment";
import AddDocs from "./user/AddDocs";
import Notification from "./pages/Notification";
import UserProfile from "./user/UserProfile";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./user/NotFound";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/notification" element={<Notification />} />

      <Route path="/adminHome" element={<AdminHome />} />
      <Route path="/adminUsers" element={<AdminUsers />} />
      <Route path="/adminDoctors" element={<AdminDoctors />} />
      <Route path="/adminAppointments" element={<AdminAppointments />} />

      <Route path="/userHome" element={<UserHome />} />
      <Route path="/applyDoctor" element={<ApplyDoctor />} />
      <Route path="/appointments" element={<UserAppointment />} />
      <Route path="/add-docs" element={<AddDocs />} />
      <Route path="/doctors" element={<DoctorList />} />
      <Route path="/profile" element={<UserProfile />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;