import { createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../request/api';

export const loginEffect = createAsyncThunk(
  'user/login',
  async (credentials, { dispatch, rejectWithValue }) => {
    try {
      // Make the login API request
      const response = await api.post('/auth/login', credentials);
      const { accessToken, refreshToken } = response.data.data;

      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);
      return response.data;
    } catch (error) {
      console.error('Login failed:', error);
      return rejectWithValue('Login failed, please try again.');
    }
  }
);
export const fetchUserProfileEffect = createAsyncThunk(
  'user/me',
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const response = await api.get('/auth/me');
      return response.data;
    } catch (error) {
      console.error('Fetching user profile failed:', error);
      return rejectWithValue('Failed to fetch user profile.');
    }
  }
  
);

