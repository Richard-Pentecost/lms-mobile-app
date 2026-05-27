import { createAsyncThunk } from '@reduxjs/toolkit';

export const actionCreatorFn = createAsyncThunk(
  'data/FETCH_RANDOM_NAME',
  async () => {
    const response = await fetch('https://randomuser.me/api');
    const data = await response.json();
    return data.results[0].email;
  }
);

export const fetchRandomName = () => {
  function createOfflineThunk() {
    const forOffline = actionCreatorFn();
    return Object.assign(forOffline, actionCreatorFn, {
      interceptInOffline: true,
      meta: {
        ...(actionCreatorFn.meta || {}),
        name: 'fetchRandomName' + Math.random(),
        retry: true,
        args: [],
      },
    });
  }
  return createOfflineThunk();
};
