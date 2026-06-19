function DoctorCard({
  name,
  email,
  phone,
  time,
}) {
  return (
    <div className="doctor-item">
      <h3>{name}</h3>

      <p>{email}</p>

      <p>{phone}</p>

      <p>{time}</p>
    </div>
  );
}

export default DoctorCard;