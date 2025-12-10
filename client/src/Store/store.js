import { configureStore } from '@reduxjs/toolkit'
import usersReducer from "../Features/UserSlice";
import feedbackReducer from "../Features/FeedBackSlice"

export const store = configureStore({
  reducer: {
    users:usersReducer,
    feedback: feedbackReducer,
  },
})
