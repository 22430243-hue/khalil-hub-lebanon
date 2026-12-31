import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "./Components/NavBar";
import Footer from "./Components/footer";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Events from "./Pages/Events";
import Contact from "./Pages/Contact";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import Admin from "./Pages/Admin";
import "./App.css";

// Restore login state after refresh
function getLoginStatus() {
  const token = localStorage.getItem("token");
  const userName = localStorage.getItem("userName");

  return Boolean(token && userName);
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(getLoginStatus);

  const isAdmin =
    localStorage.getItem("userRole") === "admin";

  return (
    <BrowserRouter>
      <Navbar
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
      />

      <Routes>
        <Route
          path="/login"
          element={
            isLoggedIn
              ? <Navigate to={isAdmin ? "/admin" : "/events"} replace />
              : <Login setIsLoggedIn={setIsLoggedIn} />
          }
        />

        <Route path="/signup" element={<Signup />} />

        <Route
          path="/admin"
          element={
            isLoggedIn && isAdmin
              ? <Admin />
              : <Navigate to="/login" replace />
          }
        />

        <Route
          path="/events"
          element={
            isLoggedIn
              ? <Events />
              : <Navigate to="/login" replace />
          }
        />

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
