import { createSlice } from '@reduxjs/toolkit';
import { fetchRegionsCreatorFn } from './regionsThunk';

const initialState = {
  regions: null,
  loading: false,
  errorMessage: '',
};

const regionsSlice = createSlice({
  name: 'regions',
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchRegionsCreatorFn.pending, (state) => {
        state.loading = true;
        state.errorMessage = '';
      })
      .addCase(fetchRegionsCreatorFn.fulfilled, (state, action) => {
        state.regions = action.payload;
        state.loading = false;
      })
      .addCase(fetchRegionsCreatorFn.rejected, (state, action) => {
        state.loading = false;
        state.errorMessage = action.payload;
      });
  },
});

export default regionsSlice.reducer;
