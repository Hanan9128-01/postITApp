import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// GET feedbacks
export const getFeedbacks = createAsyncThunk(
  "feedback/getFeedbacks",
  async () => {
    try {
      const res = await axios.get(`${process.env.REACT_APP_SERVER_URL}/feedbacks`);
      return res.data.feedbacks;
    } catch (err) {
      console.log(err);
      return [];
    }
  }
);

// POST new feedback
export const saveFeedback = createAsyncThunk(
  "feedback/saveFeedback",
  async (feedbackData) => {
    try {
      const res = await axios.post(`${process.env.REACT_APP_SERVER_URL}/saveFeedback`, feedbackData);
      return res.data.feedback; // feedback object
    } catch (err) {
      console.log(err);
      return null;
    }
  }
);

// LIKE feedback
export const likeFeedback = createAsyncThunk(
  "feedback/likeFeedback",
  async ({ feedbackId, userId }) => {
    try {
      const res = await axios.put(`${process.env.REACT_APP_SERVER_URL}/likeFeedback`, { feedbackId, userId });
      return res.data.feedback;
    } catch (err) {
      console.log(err);
      return null;
    }
  }
);

const feedbackSlice = createSlice({
  name: "feedback",
  initialState: { feedbacks: [], status: "idle" },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getFeedbacks.fulfilled, (state, action) => {
        state.feedbacks = action.payload;
      })
      .addCase(saveFeedback.fulfilled, (state, action) => {
        if (action.payload) state.feedbacks = [action.payload, ...state.feedbacks];
      })
      .addCase(likeFeedback.fulfilled, (state, action) => {
        if (action.payload) {
          const idx = state.feedbacks.findIndex(f => f._id === action.payload._id);
          if (idx !== -1) state.feedbacks[idx].likes = action.payload.likes;
        }
      });
  },
});

export default feedbackSlice.reducer;
