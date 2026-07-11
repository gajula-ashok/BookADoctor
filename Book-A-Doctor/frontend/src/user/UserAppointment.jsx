import { useEffect, useState } from "react";
import axios from "axios";
import { Table, Container, Alert, Badge } from "react-bootstrap";
import { message } from "antd";

const UserAppointments = () => {
  const [appointments, setAppointments] = useState([]);

  // Fetch user appointments
  const getAppointments = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8001/api/appointment/user-appointments",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (res.data.success) {
        setAppointments(res.data.data);
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      message.error("Unable to fetch appointments");
    }
  };

  useEffect(() => {
    getAppointments();
  }, []);

  // Status Badge
  const getStatusBadge = (status) => {
    switch (status) {
      case "Approved":
        return <Badge bg="success">Approved</Badge>;
      case "Rejected":
        return <Badge bg="danger">Rejected</Badge>;
      case "Completed":
        return <Badge bg="primary">Completed</Badge>;
      default:
        return <Badge bg="warning">Pending</Badge>;
    }
  };

  return (
    <Container className="mt-4">
      <h2 className="text-center mb-4">
        My Appointments
      </h2>

      {appointments.length > 0 ? (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>#</th>
              <th>Doctor</th>
              <th>Specialization</th>
              <th>Date & Time</th>
              <th>Fees</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((appointment, index) => (
              <tr key={appointment._id}>
                <td>{index + 1}</td>

                <td>{appointment.doctorName}</td>

                <td>{appointment.specialization}</td>

                <td>{appointment.dateTime}</td>

                <td>₹ {appointment.fees}</td>

                <td>
                  {getStatusBadge(appointment.status)}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <Alert variant="info" className="text-center">
          No appointments found.
        </Alert>
      )}
    </Container>
  );
};

export default UserAppointments;