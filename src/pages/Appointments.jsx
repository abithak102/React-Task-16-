import { useState, useRef } from "react";
import doctors from "../data/doctors";

function Appointments() {
  const nameRef = useRef();

  const [form, setForm] = useState({
    name: "",
    age: "",
    phone: "",
    doctor: "",
    date: "",
  });

  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.age ||
      !form.phone ||
      !form.doctor ||
      !form.date
    ) {
      setMessage("Please fill all fields");
      return;
    }

    if (!/^\d{10}$/.test(form.phone)) {
      setMessage(
        "Phone number must contain exactly 10 digits"
      );
      return;
    }

    setMessage(
      "Appointment Booked Successfully ✅"
    );

    setForm({
      name: "",
      age: "",
      phone: "",
      doctor: "",
      date: "",
    });

    nameRef.current.focus();
  };

  return (
    <div className="container">
      <h1>Book Appointment</h1>

      <form
        onSubmit={handleSubmit}
        className="form"
      >
        <input
          ref={nameRef}
          type="text"
          placeholder="Patient Name"
          value={form.name}
          onChange={(e) =>
            setForm({
              ...form,
              name: e.target.value,
            })
          }
        />

        <input
          type="number"
          placeholder="Age"
          value={form.age}
          onChange={(e) =>
            setForm({
              ...form,
              age: e.target.value,
            })
          }
        />

        <input
          type="text"
          placeholder="Phone Number"
          maxLength="10"
          value={form.phone}
          onChange={(e) =>
            setForm({
              ...form,
              phone: e.target.value.replace(
                /\D/g,
                ""
              ),
            })
          }
        />

        <select
          value={form.doctor}
          onChange={(e) =>
            setForm({
              ...form,
              doctor: e.target.value,
            })
          }
        >
          <option value="">
            Select Doctor
          </option>

          {doctors.map((doctor) => (
            <option
              key={doctor.id}
              value={doctor.name}
            >
              {doctor.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={form.date}
          onChange={(e) =>
            setForm({
              ...form,
              date: e.target.value,
            })
          }
        />


        <button type="submit">
          Book Appointment
        </button>
      </form>

      {message && <h3>{message}</h3>}
    </div>
  );
}

export default Appointments;