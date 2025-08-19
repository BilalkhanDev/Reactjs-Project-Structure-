import { createAsyncThunk } from '@reduxjs/toolkit';
import moment from 'moment-timezone';  // Import moment-timezone
import { api } from '../../request/api';

export const loginEffect = createAsyncThunk(
  'user/login',
  async (credentials, { dispatch, rejectWithValue }) => {
    try {
      const userTimeZone = moment.tz.guess();
      const response = await api.post('/auth/login', {
        ...credentials,
        timeZone: userTimeZone, 
      });

      const { accessToken, refreshToken } = response.data;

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
