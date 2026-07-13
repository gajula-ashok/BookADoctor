import { Link} from "react-router-dom";

function UserHome() {


  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">
        🏥 Welcome to Book Doctor
      </h2>

      <div className="row g-4">

        <div className="col-md-6">
          <div className="card text-center p-4 shadow">
            <h4>👨‍⚕️ Find Doctors</h4>
            <Link to="/doctors" className="btn btn-primary mt-3">
              View Doctors
            </Link>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card text-center p-4 shadow">
            <h4>📅 My Appointments</h4>
            <Link to="/appointments" className="btn btn-success mt-3">
              View Appointments
            </Link>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card text-center p-4 shadow">
            <h4>📝 Apply as Doctor</h4>
            <Link to="/applyDoctor" className="btn btn-warning mt-3">
              Apply
            </Link>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card text-center p-4 shadow">
            <h4>👤 My Profile</h4>
            <Link to="/profile" className="btn btn-info mt-3">
              Profile
            </Link>
          </div>
        </div>

      </div>

      
    </div>
  );
}

export default UserHome;