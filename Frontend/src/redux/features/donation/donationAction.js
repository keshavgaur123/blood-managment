import { createAsyncThunk } from "@reduxjs/toolkit";
import { donationAPI } from '../../../services/Api';
import { toast } from "react-toastify";

export const fetchDonations = createAsyncThunk(
  "donation/fetchDonations",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await donationAPI.getAll();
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

export const createDonation = createAsyncThunk(
  "donation/createDonation",
  async (donationData, { rejectWithValue }) => {
    try {
      const { data } = await donationAPI.create(donationData);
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

export const updateDonation = createAsyncThunk(
  "donation/updateDonation",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await donationAPI.update(id, data);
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

export const deleteDonation = createAsyncThunk(
  "donation/deleteDonation",
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await donationAPI.delete(id);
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
