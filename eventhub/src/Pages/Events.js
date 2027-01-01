import { useState, useEffect } from "react";
import axios from "axios";
import "../Styles/Events.css";

function Events() {
  const [allEvents, setAllEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [registered, setRegistered] = useState([]);
  const [showPayMsg, setShowPayMsg] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const token = localStorage.getItem("token");
  const headers = token ? { Authorization: `Bearer ${token}` } : {};

  const fetchEvents = () => {
    axios.get("https://khalil-hub-lebanon-production.up.railway.app/events")
      .then((res) => setAllEvents(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchEvents();

    if (token) {
      axios.get("https://khalil-hub-lebanon-production.up.railway.app/my-registrations", { headers })
        .then((res) => setRegistered(res.data))
        .catch(() => {});
    }
  }, []);

  const filtered = allEvents.filter((e) => {
    const matchSearch =
      e.title?.toLowerCase().includes(search.toLowerCase()) ||
      e.location?.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "All" || e.category === filter;
    return matchSearch && matchFilter;
  });

  const doRegister = async (event) => {
    if (!token) {
      alert("Please login first to register!");
      return;
    }
    try {
      await axios.post(`https://khalil-hub-lebanon-production.up.railway.app/events/${event.id}/register`, {}, { headers });
      setRegistered([...registered, event.id]);
      setShowPayMsg(false);
      fetchEvents(); // refresh spots
      alert("Successfully Registered! 🎉");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to register");
    }
  };

  const doUnregister = async (event) => {
    try {
      await axios.delete(`https://khalil-hub-lebanon-production.up.railway.app/events/${event.id}/register`, { headers });
      setRegistered(registered.filter((r) => r !== event.id));
      fetchEvents();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to unregister");
    }
  };

  const handleRegister = (event) => {
    if (registered.includes(event.id)) {
      doUnregister(event);
      return;
    }

    if (event.price && event.price.toLowerCase() === "free") {
      doRegister(event);
      return;
    }

    setSelectedEvent(event);
    setShowPayMsg(true);
  };

  return (
    <div className="page">
      <h1>Events</h1>
      <input
        placeholder="🔍 Search events, locations..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />
      <div className="filters">
        {["All", "Music", "Sports", "Workshop", "Education", "Festivals"].map((c) => (
          <button key={c} onClick={() => setFilter(c)} className={filter === c ? "active" : ""}>
            {c}
          </button>
        ))}
      </div>

      <div className="grid">
        {filtered.map((e) => (
          <div key={e.id} className="event-card">
            <span className="badge">{e.category}</span>
            <h3>{e.title}</h3>
            <p>📅 {new Date(e.event_date).toLocaleDateString()} {e.event_time}</p>
            <p>📍 {e.location}</p>
            <p><b>{e.price}</b> • {e.spots} spots left</p>
            <p>{e.description}</p>
            <button onClick={() => handleRegister(e)} className="btn-small">
              {registered.includes(e.id) ? "✅ Registered" : "Register"}
            </button>
          </div>
        ))}
      </div>

      {filtered.length === 0 && <p>No events found 😕</p>}

      {showPayMsg && (
        <div style={{ position: "fixed", top: "0", left: "0", right: "0", bottom: "0", background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
          <div style={{ background: "white", borderRadius: "20px", padding: "25px", width: "90%", maxWidth: "350px", textAlign: "center" }}>
            <h3>💳 Payment</h3>
            <p><b>{selectedEvent?.price}</b></p>
            <p>This is a paid event. Click Pay to confirm registration.</p>
            <button onClick={() => doRegister(selectedEvent)} className="btn-small" style={{ marginTop: "10px", marginRight: "10px" }}>
              Pay & Register
            </button>
            <button onClick={() => setShowPayMsg(false)} className="btn-small" style={{ marginTop: "10px" }}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Events;