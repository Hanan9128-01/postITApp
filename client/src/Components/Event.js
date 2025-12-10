import { Link } from "react-router-dom";
import {  Row, Container } from "reactstrap";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import axios from "axios";
import userimg from "../Images/user.png";

const Event = () => {


  // 🟦 1- جلب بيانات المستخدم من Redux
   const {user} = useSelector( state => state.users) //1
   const events = useSelector((state) => state.users.events);

 //2 Location
 const [ip , setIp] = useState(null) 
 const [country , setCountry]= useState(null)
 const [region , setRegion] = useState(null)

 async function getGeoLocationDtae(){

  try{
    const response = await  axios.get(`${process.env.REACT_APP_LOCATION_API_KEY}`) //axios send http request 
    setIp(response.data.ip)  //store
    setCountry(response.data.location.country)
    setRegion(response.data.location.region)
  }
  catch(error){
    console.log(error)
  }
 }
 
 //3

 useEffect(() => {getGeoLocationDtae()} , [])

  
    if (!events || events.length === 0) {
      return <p className="text-center mt-5">No events added yet.</p>;
    }

  return (
    <Container className="mt-5">

      {/* 🟩 قسم بيانات المستخدم */}
     <div
  className="text-center mb-4 p-3"
  style={{ background: "#f5f7fa", borderRadius: "10px" }}
>
  <img
    src={userimg}
    alt=""
    width="70"
    style={{ borderRadius: "50%" }}
  />
  <h5 style={{ marginTop: "8px", fontSize: "16px" }}>{user?.name}</h5>
  <p style={{ color: "gray", fontSize: "14px", margin: 0 }}>{user?.email}</p>


        <p style={{ marginTop: "10px" }}>
          <b>Your IP:</b> {ip} <br/>
          <b>Country:</b> {country}<br />
          <b>Region:</b> {region}
        </p>
      </div>

      <h3 className="text-center mb-2" style={{ fontWeight: "bold", color: "blue" }}>
  Available Events
</h3>

<Row className="justify-content-center mt-2">
  <div className="container mt-2">
    <div className="table-responsive">
      <table className="table table-striped table-bordered text-center">
        <thead className="table-primary">
          <tr>
                      <th>Title</th>
                      <th>Location</th>
                      <th>Region</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {events.map((event, index) => (
                      <tr key={index}>
                        <td>{event.title}</td>
                        <td>{event.location}</td>
                        <td>{event.region}</td>
                        <td>{event.eventDate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
        
              <div className="text-center mt-3">
                <Link to="/event">
                  <button className="btn btn-primary">Back to Add Event</button>
                </Link>
              </div>
            </div>

        


      </Row>

    </Container>
  );
};

export default Event;