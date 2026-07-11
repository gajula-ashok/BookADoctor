import { useEffect, useState } from "react";
import { Layout, Menu, Badge, message } from "antd";
import {
  HomeOutlined,
  TeamOutlined,
  UserOutlined,
  CalendarOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import axios from "axios";

import AdminDoctors from "./AdminDoctors";
import AdminUsers from "./AdminUsers";
import AdminAppointments from "./AdminAppointments";

const { Header, Sider, Content } = Layout;

const AdminHome = () => {
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [admin, setAdmin] = useState(null);

  const getAdminInfo = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8001/api/admin/get-admin-info",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (res.data.success) {
        setAdmin(res.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAdminInfo();
  }, []);

  const logout = () => {
    localStorage.clear();
    message.success("Logged Out Successfully");
    window.location.href = "/";
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* Sidebar */}
      <Sider>

        <div
          style={{
            color: "white",
            textAlign: "center",
            padding: "20px",
            fontSize: "22px",
            fontWeight: "bold",
          }}
        >
          Admin Panel
        </div>

        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[activeMenu]}
          onClick={(e) => setActiveMenu(e.key)}
        >
          <Menu.Item
            key="dashboard"
            icon={<HomeOutlined />}
          >
            Dashboard
          </Menu.Item>

          <Menu.Item
            key="doctors"
            icon={<TeamOutlined />}
          >
            Doctors
          </Menu.Item>

          <Menu.Item
            key="users"
            icon={<UserOutlined />}
          >
            Users
          </Menu.Item>

          <Menu.Item
            key="appointments"
            icon={<CalendarOutlined />}
          >
            Appointments
          </Menu.Item>

          <Menu.Item
            key="logout"
            icon={<LogoutOutlined />}
            onClick={logout}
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
          <h3>Welcome Admin</h3>

          <Badge count={0}>
            <UserOutlined style={{ fontSize: 24 }} />
          </Badge>
        </Header>

        <Content style={{ margin: "20px" }}>

          {activeMenu === "dashboard" && (
            <div>

              <h2>Dashboard</h2>

              <div className="row">

                <div className="col-md-4">
                  <div className="card shadow p-3">
                    <h4>Total Doctors</h4>
                    <h2>--</h2>
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="card shadow p-3">
                    <h4>Total Users</h4>
                    <h2>--</h2>
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="card shadow p-3">
                    <h4>Total Appointments</h4>
                    <h2>--</h2>
                  </div>
                </div>

              </div>

            </div>
          )}

          {activeMenu === "doctors" && (
            <AdminDoctors />
          )}

          {activeMenu === "users" && (
            <AdminUsers />
          )}

          {activeMenu === "appointments" && (
            <AdminAppointments />
          )}

        </Content>

      </Layout>

    </Layout>
  );
};

export default AdminHome;