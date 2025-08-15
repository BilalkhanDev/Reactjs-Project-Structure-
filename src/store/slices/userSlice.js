// src/redux/slices/userSlice.js
import { createSlice } from '@reduxjs/toolkit';
import { loginEffect, fetchUserProfileEffect } from '../effects/user.effects';

const initialState = {
  profile: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserProfile: (state, action) => {
      state.profile = action.payload; 
      state.isAuthenticated = true;
      state.loading = false;
      state.error = null;
    },
    clearUserProfile: (state) => {
      state.profile = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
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
    // Handle loginEffect
    builder
      .addCase(loginEffect.pending, (state) => {
        state.loading = true;
      })
      .addCase(loginEffect.fulfilled, (state, action) => {
        state.profile = action.payload.profile;  // Set the profile data from login
        state.isAuthenticated = true;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.loading = false;
        state.error = null;
      })
      .addCase(loginEffect.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      })
      
      // Handle fetchUserProfileEffect
      .addCase(fetchUserProfileEffect.pending, (state) => {
        state.loading = true;  // Show loading when fetching profile
      })
      .addCase(fetchUserProfileEffect.fulfilled, (state, action) => {
        state.profile = action.payload;  // Set the profile data from the API
        state.isAuthenticated = true;
        state.loading = false;
        state.error = null;
      })
      .addCase(fetchUserProfileEffect.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      });
  },
});

export const { setUserProfile, clearUserProfile, setLoading, setError } = userSlice.actions;
export default userSlice.reducer;
