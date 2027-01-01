import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import "../Styles/Signup.css";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !password) {
      alert("Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const response = await axios.post(
        "https://khalil-hub-lebanon-production.up.railway.app/signup",
        {
          name: name.trim(),
          email: email.trim(),
          password,
        }
      );

      if (response.data.success) {
        alert("Account created successfully");
        navigate("/login");
      }

    } catch (error) {
      console.log(error);

      if (error.response?.status === 409) {
        alert("This email is already registered");
      } else {
        alert(
          error.response?.data?.message || "Signup failed"
        );
      }
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-wrapper">

        <div className="signup-left">
          <h1>Khalil Hub Lebanon</h1>

          <p>
            Join our community and discover amazing
            concerts, workshops, festivals and activities
            happening across Lebanon.
          </p>

          <ul>
            <li>🎵 Explore Events</li>
            <li>🎫 Register Easily</li>
            <li>🌟 Discover New Experiences</li>
            <li>🤝 Connect With Communities</li>
          </ul>
        </div>

        <div className="signup-right">
          <h2>Create Account</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Email Address"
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

            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            <button type="submit">
              Sign Up
            </button>
          </form>

          <p>
            Already have an account?
          </p>

          <Link to="/login">
            <button className="login-btn">
              Login
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Signup;
