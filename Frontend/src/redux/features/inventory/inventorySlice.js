import { createSlice } from "@reduxjs/toolkit";
import { fetchInventory, createInventory, updateInventory } from "./inventoryAction";

const initialState = {
  inventory: [],
  loading: false,
  error: null,
};

const inventorySlice = createSlice({
  name: "inventory",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Fetch inventory
    builder.addCase(fetchInventory.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchInventory.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.inventory = payload;
    });
    builder.addCase(fetchInventory.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });

    // Create inventory
    builder.addCase(createInventory.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(createInventory.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.inventory.push(payload);
    });
    builder.addCase(createInventory.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });

    // Update inventory
    builder.addCase(updateInventory.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(updateInventory.fulfilled, (state, { payload }) => {
      state.loading = false;
      const index = state.inventory.findIndex((i) => i.id === payload.id);
      if (index !== -1) {
        state.inventory[index] = payload;
      }
    });
    builder.addCase(updateInventory.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });
  },
});

export default inventorySlice;
