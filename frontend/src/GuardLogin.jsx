
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function GuardLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/guard-login",
        {
          email,
          password,
        }
      );

      localStorage.setItem("token", response.data.token);

      alert("Guard login successful!");

      navigate("/visitor-entry");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Guard login failed. Please try again."
      );
    }
  }

  return (
    <div>
      <h2>Guard Login</h2>

      <form onSubmit={handleLogin}>
        <div>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter guard email"
            required
          />
        </div>

        <div>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            required
          />
        </div>

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default GuardLogin;
