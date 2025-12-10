
import {createSlice , createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import EventData from "../EventData";

export const login = createAsyncThunk(
  "users/login",
  async (userData, { rejectWithValue }) => {
    try {
      const { email, password } = userData;
      const response = await axios.post(`${process.env.REACT_APP_SERVER_URL}/login`, { email, password });

      const user = response.data.user;
      const msg = response.data.msg;

      return { user, msg }; // يجب أن تعود ككائن
    } catch (error) {
      const msg = error.response?.data?.msg || "Login failed";
      return rejectWithValue({ msg });
    }
  }
);

export const logout = createAsyncThunk("users/logout" , async() => {
 const response = await axios.post(`${process.env.REACT_APP_SERVER_URL}/logout`)
 const msg = response.data.msg
 console.log(msg)
})

export const registerUser = createAsyncThunk(
  "users/registerUser",
  async (userData, { rejectWithValue }) => {
    try {
      const { name, email, password } = userData;
      const response = await axios.post(`${process.env.REACT_APP_SERVER_URL}/registerUser`, { name, email, password });

      const user = response.data.user;
      const msg = response.data.msg;

      return { user, msg };
    } catch (error) {
      const msg = error.response?.data?.msg || "Registration failed";
      return rejectWithValue({ msg });
    }
  }
);

export const userSlice = createSlice({
  name: "users", //name of the state
initialState: {
    events: EventData, // مصفوفة الأحداث
    user: null,
    msg: null,
    status: null,
    isLogin: false,
  },// initial value of the state

  reducers: {
      addEvent(state, action) {
      state.events.push(action.payload);
    },

    deleteEvent(state, action) {
      state.events = state.events.filter(
        (event) => event.title !== action.payload
      );
    },

    updateEvent(state, action) {
  const even = state.events.find(event => event.title === action.payload.oldTitle);
  if (even) {
    even.title = action.payload.title;
    even.location = action.payload.location;
    even.region = action.payload.region;
    even.eventDate = action.payload.eventDate;
  }
}
   },

   extraReducers: (builder) => {
    // تسجيل مستخدم جديد
    builder
      .addCase(registerUser.pending, (state) => {
        state.status = "pending";
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.status = "success";
        state.user = action.payload.user;
        state.msg = action.payload.msg;
        state.isLogin = true; // ✅ تحديث isLogin بعد التسجيل
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = "rejected";
        state.msg = action.payload?.msg;
      })

      // تسجيل الدخول
      .addCase(login.pending, (state) => {
        state.status = "pending";
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = "success";
        state.user = action.payload.user;
        state.msg = action.payload.msg;
        state.isLogin = true; // ✅ تحديث isLogin بعد تسجيل الدخول
      })
      .addCase(login.rejected, (state, action) => {
        state.status = "rejected";
        state.user = null;
        state.msg = action.payload?.msg;
        state.isLogin = false;
      });
  },
});

//export const { } = userSlice.actions; //export the function

export default userSlice.reducer;
export const { addEvent , deleteEvent , updateEvent} = userSlice.actions
