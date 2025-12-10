import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import UserModel from "./Models/UserModel.js";
import FeedbackModel from "./Models/FeedbackModel.js";
import dotenv from 'dotenv' //3
import bcrypt from 'bcrypt'


const app = express();
app.use(express.json());
app.use(cors());

dotenv.config()

//1connect with database
const conster =`mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_USEPASSWORD}@postitapp.4ppd2eo.mongodb.net/${process.env.DB_NAME}?appName=PostITApp`;
mongoose.connect(conster)

//2express post method to handle http request and register data into userEvent collection.. ///POST  send user data to server 
app.post("/registerUser" , async(req , res) => {

try{
      const {name , email , password  } = req.body
      const hashPwd = await bcrypt.hash(password , 10)
      const user = UserModel({name , email , password : hashPwd })
      await user.save();
      res.send({user : user , msg : " document saved "})
}

catch(error){
    console.log(error)
    res.status(500).send({ msg : "Have Error "})
}
})

//3express post method to handle post request and authenticaite a user
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await UserModel.findOne({ email: email });
    
    if (!user) {
      return res.status(401).send({ msg: "Invalid email" });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(401).send({ msg: "Password Incorrect" });
    }

    // نجاح تسجيل الدخول
    return res.status(200).send({ user: user, msg: "Authentication Successful" });

  } 
  catch (error) {
    console.log(error);
    res.status(500).send({ msg: "Server Error" });
  }
});

app.post("/logout" , async(req , res) => {
  res.status(200).send({msg : "LogOut succsesful "})
})

//6express method to handle http get request to get all the post
app.get("/feedbacks", async (req, res) => {
  try {
    const feedbacks = await FeedbackModel.find().sort({ createdAt: -1 });
    res.json({ feedbacks });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Error fetching feedbacks" });
  }
});

// POST new feedback
app.post("/saveFeedback", async (req, res) => {
  try {
    const { comment, userName, userEmail } = req.body;
    const feedback = new FeedbackModel({ comment, userName, userEmail });
    await feedback.save();
    res.json({ feedback, msg: "Feedback added successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Error saving feedback" });
  }
});

// PUT like feedback
app.put("/likeFeedback", async (req, res) => {
  try {
    const { feedbackId, userId } = req.body;
    const feedback = await FeedbackModel.findById(feedbackId);
    if (!feedback) return res.status(404).json({ msg: "Feedback not found" });

    if (!feedback.likes.users.includes(userId)) {
      feedback.likes.users.push(userId);
      feedback.likes.count = feedback.likes.users.length;
      await feedback.save();
    }
    res.json({ feedback });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Error liking feedback" });
  }
});


app.listen(3001 , () => {
    console.log(" Connect with DB")
})