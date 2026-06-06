import { createAsyncThunk } from "@reduxjs/toolkit";
import { bloodRequestAPI } from '../../../services/Api';
import { toast } from "react-toastify";

export const fetchBloodRequests = createAsyncThunk(
  "bloodRequest/fetchBloodRequests",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await bloodRequestAPI.getAll();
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

export const createBloodRequest = createAsyncThunk(
  "bloodRequest/createBloodRequest",
  async (requestData, { rejectWithValue }) => {
    try {
      const { data } = await bloodRequestAPI.create(requestData);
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

export const approveBloodRequest = createAsyncThunk(
  "bloodRequest/approveBloodRequest",
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await bloodRequestAPI.approve(id);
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

export const rejectBloodRequest = createAsyncThunk(
  "bloodRequest/rejectBloodRequest",
  async ({ id, reason }, { rejectWithValue }) => {
    try {
      const { data } = await bloodRequestAPI.reject(id, reason);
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

export const deleteBloodRequest = createAsyncThunk(
  "bloodRequest/deleteBloodRequest",
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await bloodRequestAPI.delete(id);
      if (data.status) {
        toast.success(data.message);
        return id;
      }
      return rejectWithValue(data.message);
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);
