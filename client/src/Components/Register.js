import { Button, Container, Row, Col } from "reactstrap";
import { useState, useEffect } from "react";
import { userSchemaValidation } from "../Validations/UserValidations";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../Features/UserSlice";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, status, msg, isLogin } = useSelector((state) => state.users);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // React Hook Form + Yup
  const {
    register: hookRegister,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(userSchemaValidation),
  });

  // إعادة التوجيه بعد التسجيل
  useEffect(() => {
    if (isLogin) navigate("/event");
  }, [isLogin, navigate]);

  const onSubmit = (data) => {
    const userData = { name, email, password };
    dispatch(registerUser(userData));
  };

  return (
    <Container
      fluid
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh", backgroundColor: "#f0f2f5" }}
    >
      <Row className="w-100 justify-content-center">
        <Col lg="6" md="8" sm="12">
          <form
            className="p-4"
            onSubmit={handleSubmit(onSubmit)}
            style={{
              backgroundColor: "#fff",
              borderRadius: "12px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
            }}
          >
            <div className="text-center mb-4">
              <h2 style={{ color: "#0d6efd", fontWeight: "bold" }}>Register</h2>
            </div>

            <div className="form-group mb-3">
              <input
                type="text"
                className="form-control form-control-lg"
                placeholder="Enter your name..."
                {...hookRegister("name", { onChange: (e) => setName(e.target.value) })}
              />
              <p className="text-danger mt-1">{errors.name?.message}</p>
            </div>

            <div className="form-group mb-3">
              <input
                type="email"
                className="form-control form-control-lg"
                placeholder="Enter your email..."
                {...hookRegister("email", { onChange: (e) => setEmail(e.target.value) })}
              />
              <p className="text-danger mt-1">{errors.email?.message}</p>
            </div>

            <div className="form-group mb-3">
              <input
                type="password"
                className="form-control form-control-lg"
                placeholder="Enter your password..."
                {...hookRegister("password", { onChange: (e) => setPassword(e.target.value) })}
              />
              <p className="text-danger mt-1">{errors.password?.message}</p>
            </div>

            <div className="form-group mb-4">
              <input
                type="password"
                className="form-control form-control-lg"
                placeholder="Confirm your password..."
                {...hookRegister("confirmPassword", {
                  onChange: (e) => setConfirmPassword(e.target.value),
                })}
              />
              <p className="text-danger mt-1">{errors.confirmPassword?.message}</p>
            </div>

            <Button
              type="submit"
              color="primary"
              className="w-100"
              style={{ padding: "12px", fontSize: "18px", borderRadius: "8px" }}
            >
              Register
            </Button>

            {msg && (
              <p
                className="text-center mt-3"
                style={{ fontSize: "16px", color: msg === "document saved" ? "green" : "red" }}
              >
                {msg}
              </p>
            )}
          </form>
        </Col>
      </Row>
    </Container>
  );
};

export default Register;