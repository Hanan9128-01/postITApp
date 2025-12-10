import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../Features/UserSlice";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col } from "reactstrap";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // استدعاء الحالة من Redux
  const { user, msg, isLogin } = useSelector((state) => state.users);

  // عند الضغط على زر تسجيل الدخول
  const handleLogin = () => {
    const userData = { email, password };
    dispatch(login(userData));
  };

  // إذا كان المستخدم مسجلاً الدخول، انتقل إلى صفحة /event
  useEffect(() => {
    if (isLogin) {
      navigate("/eventpage");
    }
  }, [isLogin, navigate]);

  return (
    <Container
      fluid
      className="d-flex align-items-center justify-content-center"
      style={{ minHeight: "100vh", backgroundColor: "#f0f2f5" }}
    >
      <Row className="w-100 justify-content-center">
        <Col lg="8" md="10" sm="12">
          <form
            className="div-form mx-auto"
            style={{
              width: "100%",
              padding: "40px",
              borderRadius: "12px",
              backgroundColor: "#fff",
              boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
            }}
          >
            <div className="appTitle text-center mb-4">
              <h1 style={{ fontWeight: "bold", color: "#0d6efd" }}>Sign In</h1>
            </div>

            <div className="form-group mb-3">
              <input
                type="email"
                className="form-control form-control-lg"
                placeholder="Enter your email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group mb-4">
              <input
                type="password"
                className="form-control form-control-lg"
                placeholder="Enter your password..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="button"
              className="btn btn-primary btn-lg w-100"
              onClick={handleLogin}
              style={{ borderRadius: "8px", padding: "12px", fontSize: "18px" }}
            >
              Login
            </button>

            {msg && (
              <div
                style={{
                  marginTop: "15px",
                  color: msg === "Authentication Successful" ? "green" : "red",
                  textAlign: "center",
                  fontSize: "16px",
                }}
              >
                {msg}
              </div>
            )}
          </form>
        </Col>
      </Row>
    </Container>
  );
};

export default Login;