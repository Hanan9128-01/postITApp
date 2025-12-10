import { Navbar, Nav, NavItem } from "reactstrap";
import logo from '../Images/logo.png'
import { Link , useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import {logout} from "../Features/UserSlice"

const Header = () => {

  const dispatch = useDispatch()
  const navigate = useNavigate()

  async function handleLogOut(){
    dispatch(logout())
    await new Promise((resolve) => setTimeout(resolve , 100 ))
    navigate("/login")
  }

  return (
    <>
      <Navbar className="header">
        <Nav>
          <NavItem>
            <Link>
              <img src={logo} className="logo" alt="" height="200" width=""/>
            </Link>
          </NavItem>
          <NavItem>
            <Link to="/">Home</Link>
          </NavItem>
          <NavItem>
            <Link to="/eventpage"> Event </Link>
          </NavItem>
          <NavItem>
            <Link to="/feedback"> FeedBack </Link>
          </NavItem>
          <NavItem>
            <Link onClick={handleLogOut}>Logout</Link>
          </NavItem>
        </Nav>
      </Navbar>
    </>
  );
};

export default Header;
