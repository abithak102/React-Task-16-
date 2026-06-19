export const initialState = [];

export function patientReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [...state, action.payload];

    case "DELETE":
      return state.filter(
        (patient) => patient.id !== action.payload
      );

    case "UPDATE":
      return state.map((p) =>
        p.id === action.payload.id
          ? action.payload
          : p
      );

    default:
      return state;
  }
}