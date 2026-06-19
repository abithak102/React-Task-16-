import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Doctors from "./pages/Doctors";
import DoctorDetails from "./pages/DoctorDetails";
import Patients from "./pages/Patients";
import Appointments from "./pages/Appointments";
import About from "./pages/About";
import Contact from "./pages/Contact";

import Cardiology from "./pages/Cardiology";
import Neurology from "./pages/Neurology";
import Orthopedic from "./pages/Orthopedic";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        {/* Nested Routing */}
        <Route path="/doctors" element={<Doctors />}>
          <Route path="cardiology" element={<Cardiology />} />
          <Route path="neurology" element={<Neurology />} />
          <Route path="orthopedic" element={<Orthopedic />} />
        </Route>

        <Route
          path="/doctor/:id"
          element={<DoctorDetails />}
        />

        <Route
          path="/patients"
          element={<Patients />}
        />

        <Route
          path="/appointments"
          element={<Appointments />}
        />

        <Route path="/about" element={<About />} />

        <Route
          path="/contact"
          element={<Contact />}
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;