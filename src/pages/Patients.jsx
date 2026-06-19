import { useReducer, useState } from "react";
import {
  patientReducer,
  initialState,
} from "../reducers/patientReducer";

function Patients() {
  const [patient, setPatient] = useState({
    name: "",
    age: "",
    disease: "",
    phone: "",
  });

  const [editingId, setEditingId] = useState(null);

  const [error, setError] = useState("");

  const [patients, dispatch] = useReducer(
    patientReducer,
    initialState
  );

  const addPatient = () => {
    if (
      !patient.name.trim() ||
      !patient.age.trim() ||
      !patient.disease.trim() ||
      !patient.phone.trim()
    ) {
      setError("Please fill all fields");
      return;
    }

    if (patient.name.length < 3) {
      setError(
        "Patient name must contain at least 3 characters"
      );
      return;
    }

    if (
      Number(patient.age) < 1 ||
      Number(patient.age) > 120
    ) {
      setError("Enter a valid age");
      return;
    }

    if (!/^\d{10}$/.test(patient.phone)) {
      setError(
        "Phone number must contain exactly 10 digits"
      );
      return;
    }

    // UPDATE
    if (editingId) {
      dispatch({
        type: "UPDATE",
        payload: {
          id: editingId,
          ...patient,
        },
      });

      setEditingId(null);

      setPatient({
        name: "",
        age: "",
        disease: "",
        phone: "",
      });

      setError("");
      alert("Patient Updated Successfully");
      return;
    }

    // ADD
    dispatch({
      type: "ADD",
      payload: {
        id: Date.now(),
        ...patient,
      },
    });

    setPatient({
      name: "",
      age: "",
      disease: "",
      phone: "",
    });

    setError("");
    alert("Patient Registered Successfully");
  };

  const deletePatient = (id) => {
    dispatch({
      type: "DELETE",
      payload: id,
    });
  };

  const editPatient = (p) => {
    setEditingId(p.id);

    setPatient({
      name: p.name,
      age: p.age,
      disease: p.disease,
      phone: p.phone,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="patient-page">
      <h1>Patient Registration</h1>

      <div className="patient-form">
        <input
          type="text"
          placeholder="Patient Name"
          value={patient.name}
          onChange={(e) =>
            setPatient({
              ...patient,
              name: e.target.value,
            })
          }
        />

        <input
          type="number"
          placeholder="Age"
          min="1"
          max="120"
          value={patient.age}
          onChange={(e) =>
            setPatient({
              ...patient,
              age: e.target.value,
            })
          }
        />

        <input
          type="text"
          placeholder="Disease / Problem"
          value={patient.disease}
          onChange={(e) =>
            setPatient({
              ...patient,
              disease: e.target.value,
            })
          }
        />

        <input
          type="text"
          placeholder="Phone Number"
          maxLength="10"
          value={patient.phone}
          onChange={(e) =>
            setPatient({
              ...patient,
              phone: e.target.value.replace(
                /\D/g,
                ""
              ),
            })
          }
        />

        <button onClick={addPatient}>
          {editingId
            ? "Update Patient"
            : "Register Patient"}
        </button>

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}
      </div>

      <div className="patient-list">
        {patients.map((p) => (
          <div
            key={p.id}
            className="patient-card"
          >
            <h3>{p.name}</h3>

            <p>
              <strong>Age:</strong> {p.age}
            </p>

            <p>
              <strong>Disease:</strong>{" "}
              {p.disease}
            </p>

            <p>
              <strong>Phone:</strong>{" "}
              {p.phone}
            </p>

            <div
              style={{
                display: "flex",
                gap: "10px",
                justifyContent: "center",
                marginTop: "15px",
              }}
            >
              <button
                style={{
                  background: "#0f766e",
                }}
                onClick={() =>
                  editPatient(p)
                }
              >
                Edit
              </button>

              <button
                onClick={() =>
                  deletePatient(p.id)
                }
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Patients;