import { createAsyncThunk } from '@reduxjs/toolkit';
import { API_URL } from 'react-native-dotenv';
import { getValidToken } from '../../utils/tokenManager';

export const fetchRegionsCreatorFn = createAsyncThunk(
  'regions/FETCH_REGIONS',
  async (_, { rejectWithValue }) => {
    try {
      const token = await getValidToken();
      if (!token) return rejectWithValue('Session expired, please log in again');
      const response = await fetch(`${API_URL}/regions`, {
        headers: { Authorization: token },
      });
      if (!response.ok) throw new Error('Failed to fetch regions');
      const regions = await response.json();
      return regions;
    } catch (err) {
      console.error('ERROR:', err);
      return rejectWithValue('There was an error fetching regions');
    }
  }
);

export const fetchRegions = () => {
  function createOfflineThunk() {
    const forOffline = fetchRegionsCreatorFn();
    return Object.assign(forOffline, fetchRegionsCreatorFn, {
      interceptInOffline: true,
      meta: {
        ...(fetchRegionsCreatorFn.meta || {}),
        name: 'fetchRegions',
        retry: true,
        args: [],
      },
    });
  }
  return createOfflineThunk();
};
