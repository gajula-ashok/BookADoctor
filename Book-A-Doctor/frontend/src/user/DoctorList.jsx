import { useState, useEffect } from "react";
import axios from "axios";

function DoctorList() {
  const [doctors, setDoctors] = useState([]);

  const fetchDoctors = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/user/doctors"
      );
      setDoctors(response.data.doctors);
    } 
    catch (error) {
      alert("Failed to load doctors");
      console.log(error)
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const bookAppointment = async (doctorId) => {
    const date = prompt("Enter Appointment Date (YYYY-MM-DD)");
    const time = prompt("Enter Appointment Time (HH:MM)");

    if (!date || !time) return;

    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://localhost:5000/api/user/book-appointment",
        { doctorId, date, time },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(response.data.message);
    } catch (error) {
      alert(error.response?.data?.message || "Booking Failed");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Available Doctors</h2>

      <div className="row">
        {doctors.length === 0 ? (
          <h5 className="text-center">No Doctors Available</h5>
        ) : (
          doctors.map((doctor) => (
            <div className="col-md-4 mb-4" key={doctor._id}>
              <div className="card shadow p-3">
                <img
                  src={`http://localhost:5000/uploads/${doctor.image}`}
                  alt="Doctor"
                  className="card-img-top"
                  style={{ height: "250px", objectFit: "cover" }}
                />

                <div className="card-body">
                  <h5>{doctor.name}</h5>

                  <p>
                    <strong>Specialization:</strong> {doctor.specialization}
                  </p>

                  <p>
                    <strong>Experience:</strong> {doctor.experience} Years
                  </p>

                  <p>
                    <strong>Fees:</strong> ₹{doctor.fees}
                  </p>

                  <button
                    className="btn btn-primary w-100"
                    onClick={() => bookAppointment(doctor._id)}
                  >
                    Book Appointment
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default DoctorList;