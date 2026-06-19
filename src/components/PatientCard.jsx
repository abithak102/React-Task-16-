function PatientCard({ patient, onDelete }) {
  return (
    <div className="card">
      <h3>{patient.name}</h3>

      <button
        onClick={() => onDelete(patient.id)}
      >
        Delete
      </button>
    </div>
  );
}

export default PatientCard;