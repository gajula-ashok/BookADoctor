import { useEffect, useState } from "react";
import axios from "axios";
import { Table, Button, Container, Alert } from "react-bootstrap";
import { message } from "antd";

const AdminDoctors = () => {

  const [doctors, setDoctors] = useState([]);

  // Fetch all doctors
  const getDoctors = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8001/api/admin/get-all-doctors",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (res.data.success) {
        setDoctors(res.data.data);
      } else {
        message.error(res.data.message);
      }

    } catch (error) {
      console.log(error);
      message.error("Unable to fetch doctors");
    }
  };

  // Approve Doctor
  const approveDoctor = async (doctorId) => {

    try {

      const res = await axios.put(
        `http://localhost:8001/api/admin/approve-doctor/${doctorId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (res.data.success) {
        message.success("Doctor Approved Successfully");
        getDoctors();
      } else {
        message.error(res.data.message);
      }

    } catch (error) {
      console.log(error);
      message.error("Approval Failed");
    }
  };

  // Reject Doctor
  const rejectDoctor = async (doctorId) => {

    try {

      const res = await axios.put(
        `http://localhost:8001/api/admin/reject-doctor/${doctorId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (res.data.success) {
        message.success("Doctor Rejected");
        getDoctors();
      } else {
        message.error(res.data.message);
      }

    } catch (error) {
      console.log(error);
      message.error("Operation Failed");
    }
  };

  useEffect(() => {
    getDoctors();
  }, []);

  return (

    <Container className="mt-4">

      <h2 className="text-center mb-4">
        Doctor Management
      </h2>

      {doctors.length > 0 ? (

        <Table striped bordered hover responsive>

          <thead>

            <tr>

              <th>#</th>

              <th>Name</th>

              <th>Email</th>

              <th>Phone</th>

              <th>Specialization</th>

              <th>Experience</th>

              <th>Fees</th>

              <th>Status</th>

              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {doctors.map((doctor, index) => (

              <tr key={doctor._id}>

                <td>{index + 1}</td>

                <td>{doctor.fullName}</td>

                <td>{doctor.email}</td>

                <td>{doctor.phone}</td>

                <td>{doctor.specialization}</td>

                <td>{doctor.experience} Years</td>

                <td>₹ {doctor.fees}</td>

                <td>

                  {doctor.isApproved ? (
                    <span className="text-success fw-bold">
                      Approved
                    </span>
                  ) : (
                    <span className="text-warning fw-bold">
                      Pending
                    </span>
                  )}

                </td>

                <td>

                  {!doctor.isApproved ? (

                    <>

                      <Button
                        variant="success"
                        size="sm"
                        onClick={() =>
                          approveDoctor(doctor._id)
                        }
                      >
                        Approve
                      </Button>

                      {" "}

                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() =>
                          rejectDoctor(doctor._id)
                        }
                      >
                        Reject
                      </Button>

                    </>

                  ) : (

                    <Button
                      variant="secondary"
                      size="sm"
                      disabled
                    >
                      Approved
                    </Button>

                  )}

                </td>

              </tr>

            ))}

          </tbody>

        </Table>

      ) : (

        <Alert variant="warning">
          No Doctor Applications Found
        </Alert>

      )}

    </Container>

  );
};

export default AdminDoctors;