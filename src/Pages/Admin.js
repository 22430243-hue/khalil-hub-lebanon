
import { useState, useEffect } from "react";
import axios from "axios";
import "../Styles/Admin.css";

function Admin() {
  const [category, setCategory] = useState("");
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventTime, setEventTime] = useState("");
  const [price, setPrice] = useState("");
  const [spots, setSpots] = useState("");

  const [messages, setMessages] = useState([]);
  const [events, setEvents] = useState([]);

  const [loadingMessages, setLoadingMessages] = useState(false);
  const [loadingEvents, setLoadingEvents] = useState(false);

  // EDIT EVENT
  const [editingEventId, setEditingEventId] = useState(null);

  const getAuthHeaders = () => ({
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  // Fetch Events
  const fetchEvents = async () => {
    setLoadingEvents(true);

    try {
      const response = await axios.get(
        "http://localhost:5000/events"
      );

      setEvents(response.data);
    } catch (error) {
      console.log("Events error:", error);
      alert("Failed to load events");
    } finally {
      setLoadingEvents(false);
    }
  };

  // Fetch Messages
  const fetchMessages = async () => {
    setLoadingMessages(true);

    try {
      const response = await axios.get(
        "http://localhost:5000/messages",
        getAuthHeaders()
      );

      setMessages(response.data);
    } catch (error) {
      console.log("Messages error:", error);
      alert("Failed to load messages");
    } finally {
      setLoadingMessages(false);
    }
  };

  useEffect(() => {
    fetchEvents();
    fetchMessages();
  }, []);

  // Reset Form
  const resetForm = () => {
    setCategory("");
    setTitle("");
    setLocation("");
    setEventDate("");
    setEventTime("");
    setPrice("");
    setSpots("");
    setEditingEventId(null);
  };

  // Add or Update Event
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !category.trim() ||
      !title.trim() ||
      !location.trim() ||
      !eventDate ||
      !eventTime.trim() ||
      !price.trim() ||
      spots === "" ||
      !Number.isInteger(Number(spots)) ||
      Number(spots) < 0
    ) {
      alert("Please fill in all fields correctly!");
      return;
    }

    const eventData = {
      category: category.trim(),
      title: title.trim(),
      location: location.trim(),
      event_date: eventDate,
      event_time: eventTime.trim(),
      price: price.trim(),
      spots: Number(spots),
    };

    try {
      if (editingEventId !== null) {
        // UPDATE EVENT
        await axios.put(
          `http://localhost:5000/events/${editingEventId}`,
          eventData,
          getAuthHeaders()
        );

        alert("Event Updated Successfully! ✨");

      } else {
        // ADD EVENT
        await axios.post(
          "http://localhost:5000/add-event",
          eventData,
          getAuthHeaders()
        );

        alert("Event Added Successfully! 🎉");
      }

      resetForm();
      fetchEvents();

    } catch (error) {
      console.log(error);

      if (error.response?.status === 401) {
        alert("Please login again.");
      } else if (error.response?.status === 403) {
        alert("Only Admin can manage events.");
      } else {
        alert(
          error.response?.data?.message || "Operation failed"
        );
      }
    }
  };

  // Start Editing Event
  const handleEditEvent = (event) => {
    setEditingEventId(event.id);

    setCategory(event.category || "");
    setTitle(event.title || "");
    setLocation(event.location || "");

    const date = new Date(event.event_date);
    const formattedDate = date.toISOString().split("T")[0];

    setEventDate(formattedDate);
    setEventTime(event.event_time || "");
    setPrice(event.price || "");
    setSpots(String(event.spots ?? ""));

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete Event
  const handleDeleteEvent = async (id, eventTitle) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${eventTitle}"?`
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:5000/events/${id}`,
        getAuthHeaders()
      );

      setEvents((prev) =>
        prev.filter((event) => event.id !== id)
      );

      if (editingEventId === id) {
        resetForm();
      }

      alert("Event deleted successfully!");

    } catch (error) {
      console.log(error);

      if (error.response?.status === 401) {
        alert("Please login again.");
      } else if (error.response?.status === 403) {
        alert("Admin access required.");
      } else {
        alert("Failed to delete event.");
      }
    }
  };

  // Delete Message
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this message?")) {
      return;
    }

    try {
      await axios.delete(
        `http://localhost:5000/messages/${id}`,
        getAuthHeaders()
      );

      setMessages((prev) =>
        prev.filter((msg) => msg.id !== id)
      );

      alert("Message Deleted Successfully");

    } catch (error) {
      console.log(error);
      alert("Failed to delete message");
    }
  };

  return (
    <div style={{ padding: "30px" }}>

      <h1>Admin Dashboard</h1>

      {/* ADD / EDIT EVENT */}

      <h2>
        {editingEventId !== null
          ? "Edit Event ✏️"
          : "Add New Event"}
      </h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Event Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />

        <input
          type="date"
          value={eventDate}
          onChange={(e) => setEventDate(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Time (ex: 8:00 AM)"
          value={eventTime}
          onChange={(e) => setEventTime(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Spots"
          min="0"
          value={spots}
          onChange={(e) => setSpots(e.target.value)}
          required
        />

        <button type="submit" className="event-button">
          {editingEventId !== null
            ? "💾 Save Changes"
            : "✨ Add Event"}
        </button>

        {editingEventId !== null && (
          <button
            type="button"
            onClick={resetForm}
            style={{
              marginLeft: "10px",
              padding: "10px 18px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
        )}

      </form>

      <hr style={{ margin: "40px 0" }} />

      {/* MANAGE EVENTS */}

      <h2>Manage Events 🎪</h2>

      {loadingEvents ? (
        <p>Loading events...</p>
      ) : events.length === 0 ? (
        <p>No events available.</p>
      ) : (
        events.map((event) => (
          <div
            key={event.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "20px",
              marginTop: "15px",
              background: "#f9f9f9",
            }}
          >

            <h3>{event.title}</h3>

            <p>Category: {event.category}</p>
            <p>Location: {event.location}</p>
            <p>Price: {event.price}</p>
            <p>Spots: {event.spots}</p>

            <button
              onClick={() => handleEditEvent(event)}
              style={{
                background: "#2878d0",
                color: "white",
                border: "none",
                padding: "10px 18px",
                borderRadius: "6px",
                cursor: "pointer",
                marginTop: "10px",
                marginRight: "10px",
              }}
            >
              ✏️ Edit Event
            </button>

            <button
              onClick={() =>
                handleDeleteEvent(event.id, event.title)
              }
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "10px 18px",
                borderRadius: "6px",
                cursor: "pointer",
                marginTop: "10px",
              }}
            >
              🗑️ Delete Event
            </button>

          </div>
        ))
      )}

      <hr style={{ margin: "40px 0" }} />

      {/* CONTACT MESSAGES */}

      <h2>Contact Messages 📩</h2>

      {loadingMessages ? (
        <p>Loading messages...</p>
      ) : messages.length === 0 ? (
        <p>No messages yet.</p>
      ) : (
        messages.map((msg) => (
          <div
            key={msg.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "20px",
              marginTop: "15px",
              background: "#f9f9f9",
            }}
          >
            <h3>{msg.name}</h3>

            <p>
              <strong>Email:</strong> {msg.email}
            </p>

            <p>
              <strong>Message:</strong>
            </p>

            <p>{msg.message}</p>

            <p style={{ color: "gray", fontSize: "13px" }}>
              {new Date(msg.created_at).toLocaleString()}
            </p>

            <button
              onClick={() => handleDelete(msg.id)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "8px 15px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Delete Message
            </button>
          </div>
        ))
      )}

    </div>
  );
}

export default Admin;
