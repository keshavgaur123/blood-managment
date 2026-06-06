import { createSlice } from "@reduxjs/toolkit";
import { fetchDonations, createDonation, updateDonation, deleteDonation } from "./donationAction";

const initialState = {
  donations: [],
  loading: false,
  error: null,
};

const donationSlice = createSlice({
  name: "donation",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Fetch donations
    builder.addCase(fetchDonations.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchDonations.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.donations = payload;
    });
    builder.addCase(fetchDonations.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });

    // Create donation
    builder.addCase(createDonation.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(createDonation.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.donations.push(payload);
    });
    builder.addCase(createDonation.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });

    // Update donation
    builder.addCase(updateDonation.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(updateDonation.fulfilled, (state, { payload }) => {
      state.loading = false;
      const index = state.donations.findIndex((d) => d.id === payload.id);
      if (index !== -1) {
        state.donations[index] = payload;
      }
    });
    builder.addCase(updateDonation.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });

    // Delete donation
    builder.addCase(deleteDonation.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(deleteDonation.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.donations = state.donations.filter((d) => d.id !== payload);
    });
    builder.addCase(deleteDonation.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });
  },
});

export default donationSlice;
