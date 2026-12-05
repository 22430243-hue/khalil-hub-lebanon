import { Link } from "react-router-dom";
import "../Styles/Signup.css";

function Signup() {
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

          <form>

            <input
              type="text"
              placeholder="Full Name"
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              required
            />

            <input
              type="password"
              placeholder="Password"
              required
            />

            <input
              type="password"
              placeholder="Confirm Password"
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