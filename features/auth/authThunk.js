import { createAsyncThunk } from '@reduxjs/toolkit';
import { API_URL } from 'react-native-dotenv';
import { getTokenPayload, setToken } from '../../utils/tokenManager';

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });
      if (!response.ok) throw new Error('Login failed');
      const data = await response.json();
      setToken(data.token);
      const token = await getTokenPayload();
      return { token, user: data.user };
    } catch (err) {
      return rejectWithValue('Incorrect Login Details');
    }
  }
);
