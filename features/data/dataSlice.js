import { createSlice } from '@reduxjs/toolkit';
import { offlineActionTypes } from 'react-native-offline';
import { addDataCreatorFn, updateDataCreatorFn } from './dataThunk';

const initialState = {
  loading: false,
  errorMessage: '',
  addDataSuccess: false,
  pendingData: [],
};

const dataSlice = createSlice({
  name: 'data',
  initialState,
  reducers: {
    clearErrors: (state) => {
      state.loading = false;
      state.errorMessage = '';
    },
    clearSuccessFlag: (state) => {
      state.addDataSuccess = false;
    },
    addPendingData: (state, action) => {
      state.pendingData.push(action.payload);
    },
    removePendingData: (state, action) => {},
  },
  extraReducers: (builder) => {
    builder
      .addCase(offlineActionTypes.CONNECTION_CHANGE, () => {})
      .addCase(offlineActionTypes.FETCH_OFFLINE_MODE, (state) => {
        state.addDataSuccess = true;
      })
      .addCase(addDataCreatorFn.pending, (state) => {
        state.loading = true;
        state.errorMessage = '';
        state.addDataSuccess = false;
      })
      .addCase(addDataCreatorFn.fulfilled, (state) => {
        state.loading = false;
        state.addDataSuccess = true;
      })
      .addCase(addDataCreatorFn.rejected, (state, action) => {
        state.loading = false;
        state.errorMessage = action.payload;
      })
      .addCase(updateDataCreatorFn.pending, (state) => {
        state.loading = true;
        state.errorMessage = '';
        state.addDataSuccess = false;
      })
      .addCase(updateDataCreatorFn.fulfilled, (state) => {
        state.loading = false;
        state.addDataSuccess = true;
      })
      .addCase(updateDataCreatorFn.rejected, (state, action) => {
        state.loading = false;
        state.errorMessage = action.payload;
      });
  },
});

export const { clearErrors, clearSuccessFlag } = dataSlice.actions;

export default dataSlice.reducer;

export const getNetworkActionQueue = (state) => state.network.actionQueue;
