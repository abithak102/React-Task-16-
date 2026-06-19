import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

import HospitalProvider from "./context/HospitalContext";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <HospitalProvider>
    <App />
  </HospitalProvider>
);