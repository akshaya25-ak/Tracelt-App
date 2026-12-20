import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import useItems from "../hooks/useItems";
import { useAuth } from "../context/AuthContext";
import { useReports } from "../context/ReportContext";

function ItemDetails() {
  const { id } = useParams();
  const { items, loading } = useItems();
  const { user } = useAuth();
  const { dispatch } = useReports();

  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");

  if (loading) return <main className="container"><p>Loading...</p></main>;

  const item = items.find((i) => i.id === id);

  if (!item) {
    return (
      <main className="container">
        <p>Item not found.</p>
        <Link to="/">Back to Discover</Link>
      </main>
    );
  }

  const myClaim = item.claims.find((c) => c.username === user?.username);
  const isOwner = user && item.ownerUsername === user.username;

  function handleClaim(e) {
    e.preventDefault();

    if (message.trim().length < 5) {
      setSuccess("");
      return;
    }

    dispatch({
      type: "ADD_CLAIM",
      payload: {
        reportId: item.id,
        claim: {
          id: Date.now().toString(),
          username: user.username,
          message: message.trim(),
          status: "Pending"
        }
      }
    });

    setMessage("");
    setSuccess("Claim request submitted successfully!");
  }

  function renderClaimSection() {
    if (item.type !== "Found") return null;

    if (item.isApiItem) {
      return <p className="note">Claims are available for community reports only (this is sample data).</p>;
    }

    if (!user) {
      return <p className="note">Please <Link to="/login">login</Link> to submit a claim.</p>;
    }

    if (isOwner) {
      return <p className="note">You cannot claim your own report.</p>;
    }

    if (item.status === "Claimed") {
      return <p className="note">This item has already been claimed.</p>;
    }

    if (myClaim) {
      return (
        <p className="claim-success">
          {success && <>{success} <br /></>}
          Your claim status: {myClaim.status}
        </p>
      );
    }

    return (
      <form onSubmit={handleClaim}>
        <h3>Submit a Claim</h3>
        <textarea
          placeholder="Describe how this item is yours (min 5 characters)"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        {message.length > 0 && message.trim().length < 5 && (
          <p className="error">Please write at least 5 characters.</p>
        )}
        <button type="submit">Submit Claim</button>
      </form>
    );
  }

  return (
    <main className="container">
      <div className="card details">
        <span className={item.type === "Lost" ? "lost" : "found"}>
          {item.type}
        </span>
        <span className="badge"> {item.status}</span>

        <h2>{item.title}</h2>
        <p><strong>Category:</strong> {item.category}</p>
        <p><strong>Location:</strong> {item.location}</p>
        <p><strong>Date:</strong> {item.date}</p>
        <p><strong>Reported by:</strong> {item.ownerUsername || "Community (sample data)"}</p>
        <p><strong>Description:</strong> {item.description}</p>

        {renderClaimSection()}
      </div>

      <Link to="/">← Back to Discover</Link>
    </main>
  );
}

export default ItemDetails;
