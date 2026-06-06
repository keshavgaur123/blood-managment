import { createAsyncThunk } from "@reduxjs/toolkit";
import { inventoryAPI } from '../../../services/Api';
import { toast } from "react-toastify";

export const fetchInventory = createAsyncThunk(
  "inventory/fetchInventory",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await inventoryAPI.getAll();
      if (data.status) {
        return data.data;
      }
      return rejectWithValue(data.message);
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      return rejectWithValue(message);
    }
  }
);

export const createInventory = createAsyncThunk(
  "inventory/createInventory",
  async (inventoryData, { rejectWithValue }) => {
    try {
      const { data } = await inventoryAPI.create(inventoryData);
      if (data.status) {
        toast.success(data.message);
        return data.data;
      }
      return rejectWithValue(data.message);
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const updateInventory = createAsyncThunk(
  "inventory/updateInventory",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await inventoryAPI.update(id, data);
      if (response.data.status) {
        toast.success(response.data.message);
        return response.data.data;
      }
      return rejectWithValue(response.data.message);
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);
