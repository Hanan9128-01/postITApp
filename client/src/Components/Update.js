import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { updateEvent } from "../Features/UserSlice";

const UpdateEvent = () => {
  const { state } = useLocation();
  const event = state?.events;
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Hooks دائمًا في الأعلى
  const [title, setTitle] = useState(event?.title || "");
  const [location, setLocation] = useState(event?.location || "");
  const [region, setRegion] = useState(event?.region || "");
  const [eventDate, setEventDate] = useState(event?.eventDate || "");

  if (!event) return <h3>No event data found</h3>;

  const handleUpdate = (e) => {
  e.preventDefault();
  dispatch(
    updateEvent({
      oldTitle: event.title, // العنوان القديم
      title,
      location,
      region,
      eventDate,
    })
  );
    navigate("/event"); // العودة بعد التحديث
  };

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "600px",
        margin: "50px auto",
        backgroundColor: "#f8f9fa",
        borderRadius: "12px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
        border: "1px solid #e0e0e0",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "25px",
          fontWeight: "700",
          fontSize: "28px",
          color: "#1e90ff",
          textShadow: "1px 1px 2px rgba(0,0,0,0.1)",
        }}
      >
        Update Event
      </h2>

      <form onSubmit={handleUpdate}>
        <input
          type="text"
          className="form-control mb-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          className="form-control mb-2"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <select
          className="form-select mb-2"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
        >
          <option value="">Choose Region</option>
          <option value="north">North</option>
          <option value="south">South</option>
        </select>
        <input
          type="date"
          className="form-control mb-3"
          value={eventDate}
          onChange={(e) => setEventDate(e.target.value)}
        />
        <button type="submit" className="btn btn-primary w-100">
          Update Event
        </button>
      </form>
    </div>
  );
};

export default UpdateEvent;