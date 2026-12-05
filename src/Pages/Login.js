import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/Login.css";

function Login({ setIsLoggedIn }) {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
    navigate("/events");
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
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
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