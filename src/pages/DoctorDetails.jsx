import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";

function DoctorDetails() {
  const { id } = useParams();

  const { data, loading, error } =
    useFetch(
      "https://jsonplaceholder.typicode.com/users"
    );

  if (loading) return <h2>Loading...</h2>;

  if (error)
    return <h2>Error Loading Doctor</h2>;

  const doctor = data.find(
    (d) => d.id === Number(id)
  );

  if (!doctor)
    return <h2>Doctor Not Found</h2>;

  return (
    <div className="department-details">
      <h1>👨‍⚕️ {doctor.name}</h1>

      <p>
        <strong>Doctor ID:</strong>{" "}
        {doctor.id}
      </p>

      <p>
        <strong>Email:</strong>{" "}
        {doctor.email}
      </p>

      <p>
        <strong>Phone:</strong>{" "}
        {doctor.phone}
      </p>

      <p>
        <strong>Website:</strong>{" "}
        {doctor.website}
      </p>

      <p>
        <strong>Hospital:</strong>{" "}
        {doctor.company.name}
      </p>

      <p>
        <strong>City:</strong>{" "}
        {doctor.address.city}
      </p>

      <p>
        <strong>Experience:</strong>{" "}
        10 Years
      </p>

      <p>
        <strong>Available Time:</strong>{" "}
        10:00 AM - 7:00 PM
      </p>
    </div>
  );
}

export default DoctorDetails;