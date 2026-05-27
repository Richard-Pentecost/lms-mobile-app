import { createAsyncThunk } from '@reduxjs/toolkit';
import { API_URL } from 'react-native-dotenv';
import { getValidToken } from '../../utils/tokenManager';

export const fetchActiveFarmsCreatorFn = createAsyncThunk(
  'farms/FETCH_ACTIVE_FARMS',
  async (_, { rejectWithValue }) => {
    try {
      const token = await getValidToken();
      if (!token) return rejectWithValue('Session expired, please log in again');
      const response = await fetch(`${API_URL}/farms/active`, {
        headers: { Authorization: token },
      });
      if (!response.ok) throw new Error('Failed to fetch farms');
      const farms = await response.json();
      return farms;
    } catch (err) {
      console.error('ERROR:', err);
      return rejectWithValue('There was an error fetching farms');
    }
  }
);

export const fetchActiveFarms = () => {
  function createOfflineThunk() {
    const forOffline = fetchActiveFarmsCreatorFn();
    return Object.assign(forOffline, fetchActiveFarmsCreatorFn, {
      interceptInOffline: true,
      meta: {
        ...(fetchActiveFarmsCreatorFn.meta || {}),
        name: 'fetchActiveFarms',
        retry: true,
        args: [],
      },
    });
  }
  return createOfflineThunk();
};
