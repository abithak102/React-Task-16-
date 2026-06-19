import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import DoctorCard from "../components/DoctorCard";

function Cardiology() {
  const { data, loading } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  if (loading) return <h2>Loading...</h2>;

  return (
    <div className="department-details">
      <h1>❤️ Cardiology Department</h1>

      <div className="doctor-list">
        {data.slice(0, 3).map((doctor) => (
          <Link
            key={doctor.id}
            to={`/doctor/${doctor.id}`}
            style={{ textDecoration: "none" }}
          >
            <DoctorCard
              name={doctor.name}
              email={doctor.email}
              phone={doctor.phone}
              time="10:00 AM - 7:00 PM"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Cardiology;