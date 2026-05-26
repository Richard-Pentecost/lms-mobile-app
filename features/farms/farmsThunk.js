import { createAsyncThunk } from '@reduxjs/toolkit';
import { API_URL } from 'react-native-dotenv';
import { getToken } from '../../utils/tokenManager';

export const fetchActiveFarmsCreatorFn = createAsyncThunk(
  'farms/FETCH_ACTIVE_FARMS',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/farms/active`, {
        headers: { Authorization: await getToken() },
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
