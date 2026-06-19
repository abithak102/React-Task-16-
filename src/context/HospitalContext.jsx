import { createContext, useState } from "react";

export const HospitalContext = createContext();

function HospitalProvider({ children }) {
const [hospitalName] = useState("CareCore Hospital");
  return (
    <HospitalContext.Provider value={{ hospitalName }}>
      {children}
    </HospitalContext.Provider>
  );
}

export default HospitalProvider;