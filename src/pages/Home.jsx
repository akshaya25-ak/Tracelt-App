import { useState } from "react";
import ItemCard from "../components/ItemCard";
import useItems, { categories } from "../hooks/useItems";

function Home() {
  const { items, loading, error } = useItems();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [category, setCategory] = useState("All");

  const filteredItems = items.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesFilter = filter === "All" || item.type === filter;
    const matchesCategory = category === "All" || item.category === category;

    return matchesSearch && matchesFilter && matchesCategory;
  });

  return (
    <main className="container">
      <div className="hero">
        <h1>TraceIt - Lost & Found</h1>
        <p>Find lost belongings and help reunite people with their items.</p>
      </div>

      <div className="filters">
        <input
          type="text"
          placeholder="Search items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All Items</option>
          <option value="Lost">Lost Items</option>
          <option value="Found">Found Items</option>
        </select>

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="All">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {loading && <p>Loading items...</p>}
      {error && <p className="error">{error}</p>}

      <div className="grid">
        {filteredItems.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>

      {!loading && filteredItems.length === 0 && <p>No items found.</p>}
    </main>
  );
}

export default Home;