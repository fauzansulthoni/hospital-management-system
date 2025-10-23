import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import type { StaffProps } from "../types/staff";

interface StaffState {
  isLoading: boolean;
  staffList: StaffProps[];
}

const initialState: StaffState = {
  isLoading: false,
  staffList: [],
};

export const getAllStaffs = createAsyncThunk("/admin/staffs/", async () => {
  const response = await axios.get(`http://localhost:5000/api/admin/staff/`, {
    withCredentials: true,
  });
  return response.data;
});

export const addStaff = createAsyncThunk(
  "/admin/staff/add",
  async (formData: StaffProps) => {
    const response = await axios.post(
      "http://localhost:5000/api/admin/staff/",
      formData
    );
    return response.data;
  }
);

export const deleteStaff = createAsyncThunk(
  "/admin/staff/delete",
  async (id: string) => {
    const response = await axios.delete(
      `http://localhost:5000/api/admin/staff/${id}`,
      {
        withCredentials: true,
      }
    );
    return response?.data;
  }
);

export const updateStaff = createAsyncThunk(
  "/admin/staff/update",
  async (formData: StaffProps) => {
    const { _id } = formData;
    const response = await axios.put(
      `http://localhost:5000/api/admin/staff/${_id}`,
      formData,
      {
        withCredentials: true,
      }
    );
    return response?.data;
  }
);

const StaffSlice = createSlice({
  name: "staff",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllStaffs.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAllStaffs.fulfilled, (state, action) => {
        state.isLoading = false;
        state.staffList = action.payload.data;
      })
      .addCase(getAllStaffs.rejected, (state) => {
        state.isLoading = false;
        state.staffList = [];
      })
      .addCase(addStaff.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addStaff.fulfilled, (state, action) => {
        state.isLoading = false;
        state.staffList = action.payload.success
          ? [...state.staffList, action.payload.data]
          : state.staffList;
      })
      .addCase(addStaff.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(updateStaff.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateStaff.fulfilled, (state, action) => {
        state.isLoading = false;
        state.staffList = state.staffList.map((staff) =>
          staff._id === action.payload.data._id
            ? { ...staff, ...action.payload.data }
            : staff
        );
      })
      .addCase(updateStaff.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(deleteStaff.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteStaff.fulfilled, (state, action) => {
        state.isLoading = false;
        state.staffList = state.staffList.filter(
          (staff) => staff._id !== action.payload.data._id
        );
      })
      .addCase(deleteStaff.rejected, (state) => {
        state.isLoading = false;
      });
  },
});
export default StaffSlice.reducer;
