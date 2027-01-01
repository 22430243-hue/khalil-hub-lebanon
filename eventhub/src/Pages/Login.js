import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import "../Styles/Login.css";

function Login({ setIsLoggedIn }) {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "https://khalil-hub-lebanon-production.up.railway.app/login",
        {
          email,
          password,
        }
      );

      if (response.data.success) {
        const user = response.data.user;
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("userName", user.name);
        localStorage.setItem("userEmail", user.email); 
        localStorage.setItem("userRole", user.role);
        localStorage.setItem("userId", user.id);

        setIsLoggedIn(true);

        if (user.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/events");
        }
      }
    } catch (error) {
      alert("Invalid email or password");
      console.log(error);
    }
  };

  return (
    <div className="login-page">
      <div className="login-wrapper">

        <div className="login-left">
          <h1>Khalil Hub Lebanon</h1>

          <p>
            Discover concerts, workshops, festivals and
            unforgettable events across Lebanon.
          </p>

          <ul className="features-list">
            <li>🎵 Music Events</li>
            <li>🎓 Workshops</li>
            <li>⚽ Sports Activities</li>
            <li>🎉 Festivals</li>
          </ul>
        </div>

        <div className="login-right">
          <h2>Welcome Back</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit">
              Login
            </button>

          </form>

          <p className="signup-text">
            First time here?
          </p>

          <Link to="/signup">
            <button className="signup-btn">
              Create Account
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;