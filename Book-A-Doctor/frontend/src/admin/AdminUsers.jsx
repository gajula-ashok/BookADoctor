import { useEffect, useState } from "react";
import axios from "axios";
import { Table, Button, Container, Alert } from "react-bootstrap";
import { message } from "antd";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);

  // Fetch all users
  const getUsers = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8001/api/admin/get-all-users",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (res.data.success) {
        setUsers(res.data.data);
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      message.error("Unable to fetch users");
    }
  };

  // Delete User
  const deleteUser = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this user?")) {
      return;
    }

    try {
      const res = await axios.delete(
        `http://localhost:8001/api/admin/delete-user/${userId}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (res.data.success) {
        message.success("User Deleted Successfully");
        getUsers();
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      message.error("Failed to delete user");
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <Container className="mt-4">
      <h2 className="text-center mb-4">
        User Management
      </h2>

      {users.length > 0 ? (
        <Table striped bordered hover responsive>

          <thead>
            <tr>
              <th>#</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Role</th>
              <th>Doctor</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user, index) => (
              <tr key={user._id}>

                <td>{index + 1}</td>

                <td>{user.fullName}</td>

                <td>{user.email}</td>

                <td>{user.phone}</td>

                <td>{user.type}</td>

                <td>
                  {user.isDoctor ? (
                    <span className="text-success fw-bold">
                      Yes
                    </span>
                  ) : (
                    <span className="text-danger fw-bold">
                      No
                    </span>
                  )}
                </td>

                <td>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => deleteUser(user._id)}
                  >
                    Delete
                  </Button>
                </td>

              </tr>
            ))}
          </tbody>

        </Table>
      ) : (
        <Alert variant="warning" className="text-center">
          No Users Found
        </Alert>
      )}
    </Container>
  );
};

export default AdminUsers;