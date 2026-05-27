import { createAsyncThunk } from '@reduxjs/toolkit';
import { API_URL } from 'react-native-dotenv';
import { getValidToken } from '../../utils/tokenManager';

export const addDataCreatorFn = createAsyncThunk(
  'data/ADD_DATA',
  async ({ data, previousData }, { rejectWithValue }) => {
    try {
      const token = await getValidToken();
      if (!token) return rejectWithValue('Session expired, please log in again');
      const previousDataUuid = previousData.length > 0 && previousData[0].uuid;
      const { farmFk: farmId } = data;
      const response = await fetch(`${API_URL}/farms/${farmId}/data`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: token,
        },
        body: JSON.stringify({ data, previousDataUuid }),
      });
      if (!response.ok) throw new Error('Failed to add data');
      return;
    } catch (error) {
      console.error(error);
      return rejectWithValue('There was an error adding data');
    }
  }
);

export const addData = (data) => {
  function createOfflineThunk() {
    const forOffline = addDataCreatorFn(data);
    return Object.assign(forOffline, addDataCreatorFn, {
      interceptInOffline: true,
      meta: {
        ...(addDataCreatorFn.meta || {}),
        name: 'addData',
        retry: true,
        args: [data],
      },
    });
  }
  return createOfflineThunk();
};

export const updateDataCreatorFn = createAsyncThunk(
  'data/UPDATE_DATA',
  async ({ data, dataId, previousData }, { rejectWithValue }) => {
    const previousDataUuid = previousData?.uuid;
    try {
      const token = await getValidToken();
      if (!token) return rejectWithValue('Session expired, please log in again');
      const { farmFk: farmId } = data;
      const response = await fetch(
        `${API_URL}/farms/${farmId}/data/${dataId}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: token,
          },
          body: JSON.stringify({ data, previousDataUuid }),
        }
      );
      if (!response.ok) throw new Error('Failed to update data');
      return;
    } catch (error) {
      console.error(error);
      return rejectWithValue('There was an error updating data');
    }
  }
);

export const updateData = (data) => {
  function createOfflineThunk() {
    const forOffline = updateDataCreatorFn(data);
    return Object.assign(forOffline, updateDataCreatorFn, {
      interceptInOffline: true,
      meta: {
        ...(updateDataCreatorFn.meta || {}),
        name: 'updateData',
        retry: true,
        args: [data],
      },
    });
  }
  return createOfflineThunk();
};

export const deleteData = createAsyncThunk(
  'data/DELETE_DATA',
  async ({ farmId, dataId }, { rejectWithValue }) => {
    try {
      const token = await getValidToken();
      if (!token) return rejectWithValue('Session expired, please log in again');
      const response = await fetch(
        `${API_URL}/farms/${farmId}/data/${dataId}`,
        {
          method: 'DELETE',
          headers: { Authorization: token },
        }
      );
      if (!response.ok) throw new Error('Failed to delete data');
      return;
    } catch (error) {
      console.error(error);
      return rejectWithValue('There was an error deleting data');
    }
  }
);
