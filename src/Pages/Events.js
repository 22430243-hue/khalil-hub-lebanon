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

  useEffect(() => {
    axios
      .get("http://localhost:5000/events")
      .then((res) => {
        setAllEvents(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const filtered = allEvents.filter((e) => {
    const matchSearch =
      e.title?.toLowerCase().includes(search.toLowerCase()) ||
      e.location?.toLowerCase().includes(search.toLowerCase());

    const matchFilter =
      filter === "All" || e.category === filter;

    return matchSearch && matchFilter;
  });

  const handleRegister = (event) => {
    if (registered.includes(event.id)) {
      setRegistered(
        registered.filter((r) => r !== event.id)
      );
      return;
    }

    if (
      event.price &&
      event.price.toLowerCase() === "free"
    ) {
      setRegistered([...registered, event.id]);
      alert("Successfully Registered! 🎉");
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
        {[
          "All",
          "Music",
          "Sports",
          "Workshop",
          "Education",
          "Festivals",
        ].map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={filter === c ? "active" : ""}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid">
        {filtered.map((e) => (
          <div key={e.id} className="event-card">
            <span className="badge">
              {e.category}
            </span>

            <h3>{e.title}</h3>

            <p>
              📅 {new Date(e.event_date).toLocaleDateString()} {e.event_time}
            </p>

            <p>📍 {e.location}</p>

            <p>
              <b>{e.price}</b> • {e.spots} spots
              left
            </p>

            <p>{e.description}</p>

            <button
              onClick={() => handleRegister(e)}
              className="btn-small"
            >
              {registered.includes(e.id)
                ? "✅ Registered"
                : "Register"}
            </button>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p>No events found 😕</p>
      )}

      {showPayMsg && (
        <div
          style={{
            position: "fixed",
            top: "0",
            left: "0",
            right: "0",
            bottom: "0",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "white",
              borderRadius: "20px",
              padding: "25px",
              width: "90%",
              maxWidth: "350px",
              textAlign: "center",
            }}
          >
            <h3>⚠️</h3>

            <p>
              <b>{selectedEvent?.price}</b>
            </p>

            <p>
              You can't register without paying 😕
            </p>

            <button
              onClick={() =>
                setShowPayMsg(false)
              }
              className="btn-small"
              style={{ marginTop: "10px" }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Events;