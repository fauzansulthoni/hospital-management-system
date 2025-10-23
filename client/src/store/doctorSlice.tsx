import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import type { DoctorProps } from "../types/doctor";

interface DoctorState {
  isLoading: boolean;
  doctorList: DoctorProps[];
}

const initialState: DoctorState = {
  isLoading: false,
  doctorList: [],
};

export const getAllDoctors = createAsyncThunk("/admin/doctors/", async () => {
  const response = await axios.get(`http://localhost:5000/api/admin/doctor/`, {
    withCredentials: true,
  });
  return response.data;
});

export const addDoctor = createAsyncThunk(
  "/admin/doctor/add",
  async (formData: DoctorProps) => {
    const response = await axios.post(
      "http://localhost:5000/api/admin/doctor/",
      formData
    );
    return response.data;
  }
);

export const deleteDoctor = createAsyncThunk(
  "/admin/doctor/delete",
  async (id: string) => {
    const response = await axios.delete(
      `http://localhost:5000/api/admin/doctor/${id}`,
      {
        withCredentials: true,
      }
    );
    return response?.data;
  }
);

export const updateDoctor = createAsyncThunk(
  "/admin/doctor/update",
  async (formData: DoctorProps) => {
    const { _id } = formData;
    const response = await axios.put(
      `http://localhost:5000/api/admin/doctor/${_id}`,
      formData,
      {
        withCredentials: true,
      }
    );
    return response?.data;
  }
);

const DoctorSlice = createSlice({
  name: "doctor",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllDoctors.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAllDoctors.fulfilled, (state, action) => {
        state.isLoading = false;
        state.doctorList = action.payload.data;
      })
      .addCase(getAllDoctors.rejected, (state) => {
        state.isLoading = false;
        state.doctorList = [];
      })
      .addCase(addDoctor.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addDoctor.fulfilled, (state, action) => {
        state.isLoading = false;
        state.doctorList = action.payload.success
          ? [...state.doctorList, action.payload.data]
          : state.doctorList;
      })
      .addCase(addDoctor.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(updateDoctor.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateDoctor.fulfilled, (state, action) => {
        state.isLoading = false;
        state.doctorList = state.doctorList.map((doctor) =>
          doctor._id === action.payload.data._id
            ? { ...doctor, ...action.payload.data }
            : doctor
        );
      })
      .addCase(updateDoctor.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(deleteDoctor.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteDoctor.fulfilled, (state, action) => {
        state.isLoading = false;
        state.doctorList = state.doctorList.filter(
          (doctor) => doctor._id !== action.payload.data._id
        );
      })
      .addCase(deleteDoctor.rejected, (state) => {
        state.isLoading = false;
      });
  },
});
export default DoctorSlice.reducer;
