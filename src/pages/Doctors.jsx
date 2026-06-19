import { Link, Outlet } from "react-router-dom";

function Doctors() {
  const departments = [
    {
      name: "Cardiology",
      icon: "❤️",
      route: "cardiology",
      description: "Heart & Vascular Care",
    },
    {
      name: "Neurology",
      icon: "🧠",
      route: "neurology",
      description: "Brain & Nervous System",
    },
    {
      name: "Orthopedics",
      icon: "🦴",
      route: "orthopedic",
      description: "Bone & Joint Care",
    },
  ];

  return (
    <div className="doctor-page">
      <h1 className="doctor-title">
        Our Medical Departments
      </h1>

      <div className="department-grid">
        {departments.map((dept) => (
          <div
            key={dept.name}
            className="department-card"
          >
            <div className="dept-icon">
              {dept.icon}
            </div>

            <h2>{dept.name}</h2>

            <p>{dept.description}</p>

            <Link
              to={dept.route}
              className="department-btn"
            >
              View Department
            </Link>
          </div>
        ))}
      </div>

      <Outlet />
    </div>
  );
}

export default Doctors;