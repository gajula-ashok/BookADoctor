import { useEffect, useState } from "react";
import { Layout, Menu, Badge, message } from "antd";
import {
  HomeOutlined,
  CalendarOutlined,
  UserAddOutlined,
  BellOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import axios from "axios";

import DoctorList from "./DoctorList";
import ApplyDoctor from "./ApplyDoctor";
import UserAppointment from "./UserAppointment";
import Notification from "../pages/Notification";

const { Header, Sider, Content } = Layout;

const UserHome = () => {
  const [activeMenu, setActiveMenu] = useState("home");
  const [userData, setUserData] = useState(null);
  const [doctors, setDoctors] = useState([]);

  // Load logged-in user from localStorage
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("userData"));
    if (user) {
      setUserData(user);
    }
  }, []);

  // Fetch latest user info
  const getUserInfo = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8001/api/user/get-user-info",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (res.data.success) {
        setUserData(res.data.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  // Fetch all approved doctors
  const getDoctors = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8001/api/doctor/get-all-doctors",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (res.data.success) {
        setDoctors(res.data.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getUserInfo();
    getDoctors();
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.clear();
    message.success("Logged out successfully");
    window.location.href = "/";
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* Sidebar */}
      <Sider breakpoint="lg" collapsedWidth="0">
        <div
          style={{
            color: "#fff",
            fontSize: 22,
            textAlign: "center",
            padding: 20,
            fontWeight: "bold",
          }}
        >
          Book A Doctor
        </div>

        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[activeMenu]}
          onClick={(e) => setActiveMenu(e.key)}
        >
          <Menu.Item key="home" icon={<HomeOutlined />}>
            Home
          </Menu.Item>

          <Menu.Item
            key="appointment"
            icon={<CalendarOutlined />}
          >
            My Appointments
          </Menu.Item>

          {!userData?.isDoctor && (
            <Menu.Item
              key="applydoctor"
              icon={<UserAddOutlined />}
            >
              Apply Doctor
            </Menu.Item>
          )}

          <Menu.Item
            key="notification"
            icon={<BellOutlined />}
          >
            Notifications
          </Menu.Item>

          <Menu.Item
            key="logout"
            icon={<LogoutOutlined />}
            onClick={handleLogout}
          >
            Logout
          </Menu.Item>
        </Menu>
      </Sider>

      {/* Right Side */}
      <Layout>
        <Header
          style={{
            background: "#fff",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "0 20px",
          }}
        >
          <h4>Welcome {userData?.fullName}</h4>

          <Badge
            count={userData?.notification?.length || 0}
            style={{ cursor: "pointer" }}
            onClick={() => setActiveMenu("notifications")}
          >
            <BellOutlined style={{ fontSize: 24 }} />
          </Badge>
        </Header>

        <Content style={{ padding: 20 }}>
          {activeMenu === "home" && (
            <>
              <h3>Available Doctors</h3>

              <div className="row">
                {doctors.map((doctor) => (
                  <div
                    className="col-md-4 mb-3"
                    key={doctor._id}
                  >
                    <DoctorList
                      doctor={doctor}
                      userDoctorId={userData?._id}
                      userdata={userData}
                    />
                  </div>
                ))}
              </div>
            </>
          )}

          {activeMenu === "appointment" && (
            <UserAppointment />
          )}

          {activeMenu === "applydoctor" && (
            <ApplyDoctor userId={userData?._id} />
          )}

          {activeMenu === "notification" && (
            <Notification />
          )}
        </Content>
      </Layout>
    </Layout>
  );
};

export default UserHome;