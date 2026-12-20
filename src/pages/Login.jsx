import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [authError, setAuthError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  function onSubmit(data) {
    const result = login(data.username.trim(), data.password);

    if (!result.ok) {
      setAuthError(result.error);
      return;
    }

    navigate("/");
  }

  return (
    <div className="form-container">
      <h2>Login</h2>
      <p className="note">Demo account: demo / demo123</p>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          placeholder="Username"
          {...register("username", { required: "Username is required" })}
        />
        {errors.username && <p className="error">{errors.username.message}</p>}

        <input
          type="password"
          placeholder="Password"
          {...register("password", { required: "Password is required" })}
        />
        {errors.password && <p className="error">{errors.password.message}</p>}

        {authError && <p className="error">{authError}</p>}

        <button type="submit">Login</button>
      </form>

      <p>
        New user? <Link to="/register">Register here</Link>
      </p>
    </div>
  );
}

export default Login;
