import { useState } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: {
      fullName: user.fullName,
      email: user.email,
      phone: user.phone
    }
  });

  function onSubmit(data) {
    updateProfile(data);
    setEditing(false);
    setSaved(true);
  }

  function handleCancel() {
    reset({ fullName: user.fullName, email: user.email, phone: user.phone });
    setEditing(false);
  }

  return (
    <div className="form-container">
      <h2>My Profile</h2>

      {saved && !editing && (
        <p className="claim-success">Profile updated successfully!</p>
      )}

      {!editing ? (
        <>
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Full name:</strong> {user.fullName}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone || "Not added"}</p>
          <button onClick={() => { setSaved(false); setEditing(true); }}>
            Edit Profile
          </button>
        </>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)}>
          <p><strong>Username:</strong> {user.username} (cannot be changed)</p>

          <input
            placeholder="Full name"
            {...register("fullName", { required: "Full name is required" })}
          />
          {errors.fullName && <p className="error">{errors.fullName.message}</p>}

          <input
            placeholder="Email"
            {...register("email", {
              required: "Email is required",
              pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" }
            })}
          />
          {errors.email && <p className="error">{errors.email.message}</p>}

          <input
            placeholder="Phone (optional)"
            {...register("phone", {
              pattern: { value: /^[0-9]{10}$/, message: "Enter a 10-digit phone number" }
            })}
          />
          {errors.phone && <p className="error">{errors.phone.message}</p>}

          <div className="actions">
            <button type="submit">Save</button>
            <button type="button" className="danger" onClick={handleCancel}>Cancel</button>
          </div>
        </form>
      )}
    </div>
  );
}

export default Profile;
