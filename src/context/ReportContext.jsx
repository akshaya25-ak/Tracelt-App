import { createContext, useContext, useReducer } from "react";

const ReportContext = createContext();

// status of a report: "Open" -> "Claimed" (after a claim is accepted)
// status of a claim: "Pending" | "Accepted" | "Rejected"
const initialReports = [
  {
    id: "1",
    title: "Black Wallet",
    type: "Found",
    category: "Accessories",
    location: "Velachery",
    date: "2026-12-10",
    description: "Black wallet found near the bus stop.",
    ownerUsername: "demo",
    status: "Open",
    claims: []
  },
  {
    id: "2",
    title: "Blue School Bag",
    type: "Lost",
    category: "Bags",
    location: "Tambaram",
    date: "2026-12-12",
    description: "Blue school bag with books inside.",
    ownerUsername: "demo",
    status: "Open",
    claims: []
  }
];

function reportReducer(state, action) {
  switch (action.type) {
    case "ADD_REPORT":
      return [...state, action.payload];

    case "ADD_CLAIM":
      return state.map((report) =>
        report.id === action.payload.reportId
          ? { ...report, claims: [...report.claims, action.payload.claim] }
          : report
      );

    case "ACCEPT_CLAIM":
      // accept one claim, reject the other pending ones, mark report Claimed
      return state.map((report) =>
        report.id === action.payload.reportId
          ? {
              ...report,
              status: "Claimed",
              claims: report.claims.map((claim) =>
                claim.id === action.payload.claimId
                  ? { ...claim, status: "Accepted" }
                  : claim.status === "Pending"
                  ? { ...claim, status: "Rejected" }
                  : claim
              )
            }
          : report
      );

    case "REJECT_CLAIM":
      return state.map((report) =>
        report.id === action.payload.reportId
          ? {
              ...report,
              claims: report.claims.map((claim) =>
                claim.id === action.payload.claimId
                  ? { ...claim, status: "Rejected" }
                  : claim
              )
            }
          : report
      );

    default:
      return state;
  }
}

export function ReportProvider({ children }) {
  const [reports, dispatch] = useReducer(reportReducer, initialReports);

  return (
    <ReportContext.Provider value={{ reports, dispatch }}>
      {children}
    </ReportContext.Provider>
  );
}

export function useReports() {
  return useContext(ReportContext);
}
