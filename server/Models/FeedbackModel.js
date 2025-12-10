import mongoose from "mongoose";

const FeedbackSchema = new mongoose.Schema({
  comment: String,
  userName: String,
  userEmail: String,
  likes: {
    count: { type: Number, default: 0 },
    users: { type: [String], default: [] },
  },
}, { timestamps: true }); // يعطينا createdAt و updatedAt

const FeedbackModel = mongoose.model("feedbacks", FeedbackSchema);
export default FeedbackModel;