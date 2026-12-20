import { Link } from "react-router-dom";

function ItemCard({ item }) {
  return (
    <div className="card">
      <span className={item.type === "Lost" ? "lost" : "found"}>
        {item.type}
      </span>
      {item.status === "Claimed" && <span className="badge"> Claimed</span>}

      <h3>{item.title}</h3>

      <p><strong>Category:</strong> {item.category}</p>
      <p><strong>Location:</strong> {item.location}</p>
      <p><strong>Date:</strong> {item.date}</p>

      <Link to={`/items/${item.id}`} className="link-button">
        View Details
      </Link>
    </div>
  );
}

export default ItemCard;
