import { Link } from "react-router-dom";
import { useReports } from "../context/ReportContext";
import { useAuth } from "../context/AuthContext";

function MyReports() {
  const { reports, dispatch } = useReports();
  const { user } = useAuth();

  const myReports = reports.filter((r) => r.ownerUsername === user.username);

  // reports where I submitted a claim
  const myClaims = reports
    .map((report) => ({
      report,
      claim: report.claims.find((c) => c.username === user.username)
    }))
    .filter((entry) => entry.claim);

  return (
    <main className="container">
      <h2>My Reports</h2>

      <h3>Items Reported by Me</h3>

      {myReports.map((report) => (
        <div className="card" key={report.id}>
          <h3>
            <Link to={`/items/${report.id}`}>{report.title}</Link>
          </h3>
          <p>{report.type} - {report.location} - {report.date}</p>
          <p>Status: <span className="badge">{report.status}</span></p>

          <h4>Claim Requests Received</h4>
          {report.claims.length === 0 && <p>No claim requests yet.</p>}

          {report.claims.map((claim) => (
            <div className="claim-row" key={claim.id}>
              <p>
                <strong>{claim.username}</strong>: {claim.message}
              </p>
              <p>Status: <span className="badge">{claim.status}</span></p>

              {claim.status === "Pending" && report.status !== "Claimed" && (
                <div className="actions">
                  <button
                    onClick={() =>
                      dispatch({
                        type: "ACCEPT_CLAIM",
                        payload: { reportId: report.id, claimId: claim.id }
                      })
                    }
                  >
                    Accept
                  </button>
                  <button
                    className="danger"
                    onClick={() =>
                      dispatch({
                        type: "REJECT_CLAIM",
                        payload: { reportId: report.id, claimId: claim.id }
                      })
                    }
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      ))}

      {myReports.length === 0 && <p>No reports yet. <Link to="/report">Report an item</Link></p>}

      <h3>My Claim Requests</h3>

      {myClaims.map(({ report, claim }) => (
        <div className="card" key={report.id}>
          <h3>
            <Link to={`/items/${report.id}`}>{report.title}</Link>
          </h3>
          <p>Claim status: <span className="badge">{claim.status}</span></p>
        </div>
      ))}

      {myClaims.length === 0 && <p>No claim requests yet.</p>}
    </main>
  );
}

export default MyReports;
