import useFetch from "./useFetch";
import { useReports } from "../context/ReportContext";

const categories = [
  "Electronics",
  "Bags",
  "Accessories",
  "Documents",
  "Keys",
  "Clothing"
];

// Combines sample API data with reports created in the app.
// Used by both the Home page and the Item Details page.
function useItems() {
  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=6"
  );
  const { reports } = useReports();

  const apiItems = data.map((post) => ({
    id: `api-${post.id}`,
    title: post.title,
    type: post.id % 2 === 0 ? "Lost" : "Found",
    category: categories[post.id % categories.length],
    location: "Chennai",
    date: "2026-12-01",
    description: post.body,
    status: "Open",
    claims: [],
    isApiItem: true
  }));

  return { items: [...reports, ...apiItems], loading, error };
}

export { categories };
export default useItems;
