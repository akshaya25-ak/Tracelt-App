import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Register() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const [authError, setAuthError] = useState("");

  const { register: registerUser } = useAuth();
  const navigate = useNavigate();

  function onSubmit(data) {
    const result = registerUser({
      username: data.username.trim(),
      password: data.password,
      fullName: data.fullName.trim(),
      email: data.email.trim()
    });

    if (!result.ok) {
      setAuthError(result.error);
      return;
    }

    navigate("/");
  }

  return (
    <div className="form-container">
      <h2>Create Account</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          placeholder="Full name"
          {...register("fullName", { required: "Full name is required" })}
        />
        {errors.fullName && <p className="error">{errors.fullName.message}</p>}

        <input
          placeholder="Username"
          {...register("username", {
            required: "Username is required",
            minLength: { value: 3, message: "Username must be at least 3 characters" }
          })}
        />
        {errors.username && <p className="error">{errors.username.message}</p>}

        <input
          placeholder="Email"
          {...register("email", {
            required: "Email is required",
            pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" }
          })}
        />
        {errors.email && <p className="error">{errors.email.message}</p>}

        <input
          type="password"
          placeholder="Password"
          {...register("password", {
            required: "Password is required",
            minLength: { value: 6, message: "Password must be at least 6 characters" }
          })}
        />
        {errors.password && <p className="error">{errors.password.message}</p>}

        <input
          type="password"
          placeholder="Confirm password"
          {...register("confirm", {
            required: "Please confirm your password",
            validate: (value) => value === watch("password") || "Passwords do not match"
          })}
        />
        {errors.confirm && <p className="error">{errors.confirm.message}</p>}

        {authError && <p className="error">{authError}</p>}

        <button type="submit">Register</button>
      </form>

      <p>
        Already registered? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}

export default Register;
