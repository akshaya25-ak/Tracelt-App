import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

// Mock "database" of users (no backend needed)
const initialUsers = [
  {
    username: "demo",
    password: "demo123",
    fullName: "Demo User",
    email: "demo@traceit.com",
    phone: ""
  }
];

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(initialUsers);
  const [user, setUser] = useState(null);

  // Each function returns { ok, error } so pages can show messages
  function login(username, password) {
    const found = users.find(
      (u) => u.username === username && u.password === password
    );

    if (!found) {
      return { ok: false, error: "Invalid username or password." };
    }

    setUser(found);
    return { ok: true };
  }

  function register({ username, password, fullName, email }) {
    if (users.some((u) => u.username === username)) {
      return { ok: false, error: "Username already taken." };
    }

    const newUser = { username, password, fullName, email, phone: "" };
    setUsers([...users, newUser]);
    setUser(newUser);
    return { ok: true };
  }

  function updateProfile(changes) {
    const updated = { ...user, ...changes };
    setUsers(users.map((u) => (u.username === user.username ? updated : u)));
    setUser(updated);
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{ user, login, register, updateProfile, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
