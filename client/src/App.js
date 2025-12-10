import "./App.css";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import Home from "./Components/Home";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row } from "reactstrap"; //import the Reactstrap Components
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./Components/Register";
import AddEvent from "./Components/addEvent";
import Event from "./Components/Event";
import FeedBack from "./Components/Feedback";
import Update from "./Components/Update";
import Login from "./Components/login";


const App = () => {
  return (
    <Container fluid>
      <Router>
        <Row>
              <Header />
        </Row>
        <Row className="main">
          <Routes>
            <Route path="/"              element={<Home />}></Route>
            <Route path="/event"         element={<AddEvent />}></Route>
            <Route path="/register"      element={<Register />}></Route>
             <Route path="/eventpage"    element={<Event />}></Route>
             <Route path="/feedback"     element={< FeedBack />}></Route>
            <Route path="/update"        element={< Update />}></Route>
             <Route path="/login"       element={< Login />}></Route> 
          </Routes>
        </Row>
        <Row>
          <Footer />
        </Row>
      </Router>
    </Container>
  );
};

export default App;
