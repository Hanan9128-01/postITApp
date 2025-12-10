import { Row, Col, Container } from "reactstrap";
import imge1 from "../Images/imge1.png";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const goToLogin = () => {
    navigate("/login"); // ينقلك لصفحة Login
  };

  return (
    <Container
      fluid
      className="text-center"
      style={{
        marginTop: "80px",
        padding: "40px",
        backgroundColor: "#f8f9fa",
        borderRadius: "15px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      }}
    >
      <Row>
        <Col>
          <h1 style={{ color: "#072e68ff", fontWeight: "bold" }}>
            Welcome to Campus Event Management System
          </h1>
          <p
            style={{
              color: "#c53a07ff",
              marginTop: "20px",
              fontSize: "18px",
            }}
          >
            Manage and explore all campus events easily and efficiently!
          </p>
        </Col>
      </Row>

      <button
        type="button"
        onClick={goToLogin}
        style={{
          padding: "12px 40px",
          fontSize: "18px",
          borderRadius: "8px",
          backgroundColor: "#072e68ff",
          color: "#fff",
          border: "none",
          cursor: "pointer",
          marginTop: "20px",
        }}
      >
        Sign In
      </button>

      <Row className="mt-4">
        <Col md="4">
          <img
            src={imge1}
            alt=""
            style={{ width: "100%", borderRadius: "10px" }}
          />
        </Col>
        <Col md="4">
          <img
            src={imge1}
            alt=""
            style={{ width: "100%", borderRadius: "10px" }}
          />
        </Col>
        <Col md="4">
          <img
            src={imge1}
            alt=""
            style={{ width: "100%", borderRadius: "10px" }}
          />
        </Col>
      </Row>
    </Container>
  );
};

export default Home;