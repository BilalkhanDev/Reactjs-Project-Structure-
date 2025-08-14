// src/redux/thunks/authThunk.js
import { createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../request/api'; // Axios instance


// Define the async login action
export const loginEffect = createAsyncThunk(
  'user/login', // Action type
  async (credentials, { dispatch, rejectWithValue }) => {
    try {
      // Step 1: Attempt to log in
      const response = await api.post('/auth/login', credentials);
      const { accessToken, refreshToken } = response.data;
       const profileResponse = await api.get('/auth/me');  // Profile API
      const profile = profileResponse?.data;

      // Step 3: Return the tokens and profile data
      return { accessToken, refreshToken, profile};
    } catch (error) {
      console.error('Login failed:', error);
      return rejectWithValue('Login failed, please try again.'); // Return error message
    }
  }
);
