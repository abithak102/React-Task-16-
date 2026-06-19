import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import DoctorCard from "../components/DoctorCard";

function Orthopedic() {
  const { data, loading } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  if (loading) return <h2>Loading...</h2>;

  return (
    <div className="department-details">
      <h1>🦴 Orthopedic Department</h1>

      <div className="doctor-list">
        {data.slice(6, 10).map((doctor) => (
          <Link
            key={doctor.id}
            to={`/doctor/${doctor.id}`}
            style={{ textDecoration: "none" }}
          >
            <DoctorCard
              name={doctor.name}
              email={doctor.email}
              phone={doctor.phone}
              time="9:00 AM - 5:00 PM"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Orthopedic;