import { createAsyncThunk } from "@reduxjs/toolkit";
import API from '../../../services/Api';
import { toast } from "react-toastify";

export const userLogin = createAsyncThunk(
  "auth/login",
  async ({ role, email, password }, { rejectWithValue }) => {
    try {
      const { data } = await API.post("/auth/login", { email, password });
      
      if (data.status) {
        localStorage.setItem("token", data.data.token);
        localStorage.setItem("user", JSON.stringify(data.data.user));
        toast.success(data.message);
        window.location.replace("/");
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

export const userRegister = createAsyncThunk(
  "auth/register",
  async (
    {
      name,
      role,
      email,
      password,
      phone,
      organisationName,
      address,
      hospitalName,
      website,
      blood_group,
    },
    { rejectWithValue }
  ) => {
    try {
      const payload = {
        name,
        email,
        password,
        role,
      };

      if (role === 'donor') {
        payload.phone = phone;
        payload.address = address;
        payload.blood_group = blood_group;
      } else if (role === 'hospital') {
        payload.hospital_name = hospitalName;
        payload.address = address;
        payload.phone = phone;
        payload.website = website;
      }

      const { data } = await API.post("/auth/register", payload);
      
      if (data.status) {
        localStorage.setItem("token", data.data.token);
        localStorage.setItem("user", JSON.stringify(data.data.user));
        toast.success(data.message);
        window.location.replace("/login");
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

export const getCurrentUser = createAsyncThunk(
  "auth/getCurrentUser",
  async (_, { rejectWithValue }) => {
    try {
      const res = await API.get("/user");
      if (res.data?.status) {
        return res.data.data;
      }
      return rejectWithValue("Failed to fetch user");
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      return rejectWithValue(message);
    }
  }
);

export const logoutUser = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      const res = await API.post("/auth/logout");
      if (res.data?.status) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        toast.success("Logged out successfully");
        return null;
      }
      return rejectWithValue("Logout failed");
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      return rejectWithValue(message);
    }
  }
);

