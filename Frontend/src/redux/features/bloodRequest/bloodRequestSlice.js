import { createSlice } from "@reduxjs/toolkit";
import {
  fetchBloodRequests,
  createBloodRequest,
  approveBloodRequest,
  rejectBloodRequest,
  deleteBloodRequest,
} from "./bloodRequestAction";

const initialState = {
  requests: [],
  loading: false,
  error: null,
};

const bloodRequestSlice = createSlice({
  name: "bloodRequest",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Fetch requests
    builder.addCase(fetchBloodRequests.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchBloodRequests.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.requests = payload;
    });
    builder.addCase(fetchBloodRequests.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });

    // Create request
    builder.addCase(createBloodRequest.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(createBloodRequest.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.requests.push(payload);
    });
    builder.addCase(createBloodRequest.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });

    // Approve request
    builder.addCase(approveBloodRequest.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(approveBloodRequest.fulfilled, (state, { payload }) => {
      state.loading = false;
      const index = state.requests.findIndex((r) => r.id === payload.id);
      if (index !== -1) {
        state.requests[index] = payload;
      }
    });
    builder.addCase(approveBloodRequest.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });

    // Reject request
    builder.addCase(rejectBloodRequest.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(rejectBloodRequest.fulfilled, (state, { payload }) => {
      state.loading = false;
      const index = state.requests.findIndex((r) => r.id === payload.id);
      if (index !== -1) {
        state.requests[index] = payload;
      }
    });
    builder.addCase(rejectBloodRequest.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });

    // Delete request
    builder.addCase(deleteBloodRequest.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(deleteBloodRequest.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.requests = state.requests.filter((r) => r.id !== payload);
    });
    builder.addCase(deleteBloodRequest.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });
  },
});

export default bloodRequestSlice;
