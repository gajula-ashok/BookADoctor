import { useEffect, useState } from "react";
import axios from "axios";
import { Table, Alert, Container } from "react-bootstrap";
import { message } from "antd";

const AdminAppointments = () => {
  const [appointments, setAppointments] = useState([]);

  // Fetch all appointments
  const getAppointments = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8001/api/admin/get-all-appointments",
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

  return (
    <Container className="mt-4">
      <h2 className="text-center mb-4">
        All Appointments
      </h2>

      {appointments.length > 0 ? (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>#</th>
              <th>Appointment ID</th>
              <th>Patient Name</th>
              <th>Doctor Name</th>
              <th>Date & Time</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((appointment, index) => (
              <tr key={appointment._id}>
                <td>{index + 1}</td>

                <td>{appointment._id}</td>

                <td>{appointment.userName}</td>

                <td>{appointment.doctorName}</td>

                <td>{appointment.dateTime}</td>

                <td>{appointment.status}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <Alert variant="warning" className="text-center">
          No Appointments Found
        </Alert>
      )}
    </Container>
  );
};

export default AdminAppointments;