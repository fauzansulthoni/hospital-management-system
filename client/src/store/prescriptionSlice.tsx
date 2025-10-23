import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import type { PrescriptionProps } from "../types/prescription";

interface PrescriptionState {
  isLoading: boolean;
  prescriptionList: PrescriptionProps[];
}

const initialState: PrescriptionState = {
  isLoading: false,
  prescriptionList: [],
};

export const getAllPrescriptions = createAsyncThunk("/admin/prescriptions/", async () => {
  const response = await axios.get(`http://localhost:5000/api/admin/prescription/`, {
    withCredentials: true,
  });
  return response.data;
});

export const addPrescription = createAsyncThunk(
  "/admin/prescription/add",
  async (formData: PrescriptionProps) => {
    const response = await axios.post(
      "http://localhost:5000/api/admin/prescription/",
      formData
    );
    return response.data;
  }
);

export const deletePrescription = createAsyncThunk(
  "/admin/prescription/delete",
  async (id: string) => {
    const response = await axios.delete(
      `http://localhost:5000/api/admin/prescription/${id}`,
      {
        withCredentials: true,
      }
    );
    return response?.data;
  }
);

export const updatePrescription = createAsyncThunk(
  "/admin/prescription/update",
  async (formData: PrescriptionProps) => {
    const { _id } = formData;
    const response = await axios.put(
      `http://localhost:5000/api/admin/prescription/${_id}`,
      formData,
      {
        withCredentials: true,
      }
    );
    return response?.data;
  }
);

const PrescriptionSlice = createSlice({
  name: "prescription",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllPrescriptions.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAllPrescriptions.fulfilled, (state, action) => {
        state.isLoading = false;
        state.prescriptionList = action.payload.data;
      })
      .addCase(getAllPrescriptions.rejected, (state) => {
        state.isLoading = false;
        state.prescriptionList = [];
      })
      .addCase(addPrescription.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addPrescription.fulfilled, (state, action) => {
        state.isLoading = false;
        state.prescriptionList = action.payload.success
          ? [...state.prescriptionList, action.payload.data]
          : state.prescriptionList;
      })
      .addCase(addPrescription.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(updatePrescription.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updatePrescription.fulfilled, (state, action) => {
        state.isLoading = false;
        state.prescriptionList = state.prescriptionList.map((prescription) =>
          prescription._id === action.payload.data._id
            ? { ...prescription, ...action.payload.data }
            : prescription
        );
      })
      .addCase(updatePrescription.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(deletePrescription.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deletePrescription.fulfilled, (state, action) => {
        state.isLoading = false;
        state.prescriptionList = state.prescriptionList.filter(
          (prescription) => prescription._id !== action.payload.data._id
        );
      })
      .addCase(deletePrescription.rejected, (state) => {
        state.isLoading = false;
      });
  },
});
export default PrescriptionSlice.reducer;
