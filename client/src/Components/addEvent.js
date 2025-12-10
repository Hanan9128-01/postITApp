import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addEvent, deleteEvent } from "../Features/UserSlice";
import { Link } from "react-router-dom";
import { Col, Row } from "reactstrap";

const AddEvent = () => {
  const state = useSelector((state) => state.users);
  const events = state.events || [];
  const dispatch = useDispatch();

  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [region, setRegion] = useState("");
  const [eventDate, setEventDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !location || !region || !eventDate) return alert("Fill all fields");
    dispatch(addEvent({ title, location, region, eventDate }));
    setTitle("");
    setLocation("");
    setRegion("");
    setEventDate("");
  };

  const handleDelete = (title) => {
    dispatch(deleteEvent(title));
  };

  return (
    <div className="container w-90 mt-5">
      <Row>
        {/* فورم إضافة الحدث */}
        <Col md="6">
          <div
            className="p-3"
            style={{
              backgroundColor: "#f8f9fa",
              borderRadius: "10px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >
            <h3
              style={{
                color: "#1e90ff",
                marginBottom: "20px",
                textAlign: "center",
                fontWeight: "bold",
              }}
            >
              Add New Event
            </h3>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Title"
                className="form-control mb-2"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <input
                type="text"
                placeholder="Location"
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
              <button
                type="submit"
                className="btn btn-primary w-100"
                style={{
                  padding: "10px 30px",
                  fontSize: "16px",
                  borderRadius: "8px",
                  boxShadow: "0 3px 6px rgba(0,0,0,0.2)",
                  transition: "transform 0.2s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.05)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              >
                Add Event
              </button>
            </form>
          </div>
        </Col>

        {/* قائمة الأحداث */}
        <Col md="6">
          <div
            className="p-3"
            style={{
              backgroundColor: "#f8f9fa",
              borderRadius: "10px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >
            <h3
              style={{
                color: "#1e90ff",
                marginBottom: "20px",
                textAlign: "center",
                fontWeight: "bold",
              }}
            >
              Event List
            </h3>

            <table className="table table-striped table-bordered text-center">
              <thead className="table-primary">
                <tr>
                  <th>Title</th>
                  <th>Location</th>
                  <th>Region</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.map((item, index) => (
                  <tr key={index}>
                    <td>{item.title}</td>
                    <td>{item.location}</td>
                    <td>{item.region}</td>
                    <td>{item.eventDate}</td>
                    <td>
                      <button
                        className="btn btn-danger me-2"
                        onClick={() => handleDelete(item.title)}
                      >
                        Delete
                      </button>
                      
                      <Link to="/update" state={{ events: item }}>
                        <button className="btn btn-warning">Update</button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default AddEvent;