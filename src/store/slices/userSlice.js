// src/redux/slices/userSlice.js
import { createSlice } from '@reduxjs/toolkit';
import { loginEffect } from '../effects/user.effects';  // Assuming your login effect is here

const initialState = {
  profile: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  authtoken: null,  // Access token
  refreshToken: null, // Refresh token
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserProfile: (state, action) => {
      state.profile = action.payload.profile;
      state.isAuthenticated = true;
      state.accessToken = action.payload.accessToken;  // Save access token
      state.refreshToken = action.payload.refreshToken;  // Save refresh token
      state.loading = false;
      state.error = null;
    },
    clearUserProfile: (state) => {
      state.profile = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
      state.accessToken = null;
      state.refreshToken = null;
    },
    setLoading: (state) => {
      state.loading = true;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginEffect.pending, (state) => {
        state.loading = true;  // Set loading when login starts
      })
      .addCase(loginEffect.fulfilled, (state, action) => {
        // Store user profile and tokens
        state.profile = action.payload.profile;
        state.isAuthenticated = true;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.loading = false;
        state.error = null;
      })
      .addCase(loginEffect.rejected, (state, action) => {
        state.error = action.payload;  // Set error on failure
        state.loading = false;
      });
  },
});

export const { setUserProfile, clearUserProfile, setLoading, setError } = userSlice.actions;
export default userSlice.reducer;
