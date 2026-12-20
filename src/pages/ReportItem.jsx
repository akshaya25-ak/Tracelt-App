import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useReports } from "../context/ReportContext";
import { useAuth } from "../context/AuthContext";
import { categories } from "../hooks/useItems";

function ReportItem() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const { dispatch } = useReports();
  const { user } = useAuth();
  const navigate = useNavigate();

  const today = new Date().toISOString().split("T")[0];

  function onSubmit(data) {
    const newReport = {
      ...data,
      id: Date.now().toString(),
      ownerUsername: user.username,
      status: "Open",
      claims: []
    };

    dispatch({ type: "ADD_REPORT", payload: newReport });

    reset();
    navigate("/my-reports");
  }

  return (
    <div className="form-container">
      <h2>Report an Item</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          placeholder="Item Name"
          {...register("title", { required: "Item name is required" })}
        />
        {errors.title && <p className="error">{errors.title.message}</p>}

        <select {...register("type", { required: true })}>
          <option value="Lost">Lost Item</option>
          <option value="Found">Found Item</option>
        </select>

        <select {...register("category", { required: "Please choose a category" })}>
          <option value="">Select category</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        {errors.category && <p className="error">{errors.category.message}</p>}

        <input
          placeholder="Location"
          {...register("location", { required: "Location is required" })}
        />
        {errors.location && <p className="error">{errors.location.message}</p>}

        <input
          type="date"
          max={today}
          {...register("date", { required: "Date is required" })}
        />
        {errors.date && <p className="error">{errors.date.message}</p>}

        <textarea
          placeholder="Description"
          {...register("description", {
            required: "Description is required",
            minLength: { value: 10, message: "Description must be at least 10 characters" }
          })}
        />
        {errors.description && <p className="error">{errors.description.message}</p>}

        <button type="submit">Submit Report</button>
      </form>
    </div>
  );
}

export default ReportItem;
