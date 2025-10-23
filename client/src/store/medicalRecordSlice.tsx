import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import type { MedicalRecordProps } from "../types/medicalRecord";

interface MedicalRecordState {
  isLoading: boolean;
  medicalRecordList: MedicalRecordProps[];
}

const initialState: MedicalRecordState = {
  isLoading: false,
  medicalRecordList: [],
};

export const getAllMedicalRecords = createAsyncThunk(
  "/admin/medicalRecords/",
  async () => {
    const response = await axios.get(
      `http://localhost:5000/api/admin/medicalRecord/`,
      {
        withCredentials: true,
      }
    );
    return response.data;
  }
);

export const addMedicalRecord = createAsyncThunk(
  "/admin/medicalRecord/add",
  async (formData: MedicalRecordProps) => {
    const response = await axios.post(
      "http://localhost:5000/api/admin/medicalRecord/",
      formData
    );
    return response.data;
  }
);

export const deleteMedicalRecord = createAsyncThunk(
  "/admin/medicalRecord/delete",
  async (id: string) => {
    const response = await axios.delete(
      `http://localhost:5000/api/admin/medicalRecord/${id}`,
      {
        withCredentials: true,
      }
    );
    return response?.data;
  }
);

export const updateMedicalRecord = createAsyncThunk(
  "/admin/medicalRecord/update",
  async (formData: MedicalRecordProps) => {
    const { _id } = formData;
    const response = await axios.put(
      `http://localhost:5000/api/admin/medicalRecord/${_id}`,
      formData,
      {
        withCredentials: true,
      }
    );
    return response?.data;
  }
);

const MedicalRecordSlice = createSlice({
  name: "medicalRecord",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllMedicalRecords.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAllMedicalRecords.fulfilled, (state, action) => {
        state.isLoading = false;
        state.medicalRecordList = action.payload.data;
      })
      .addCase(getAllMedicalRecords.rejected, (state) => {
        state.isLoading = false;
        state.medicalRecordList = [];
      })
      .addCase(addMedicalRecord.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addMedicalRecord.fulfilled, (state, action) => {
        state.isLoading = false;
        state.medicalRecordList = [
          ...state.medicalRecordList,
          action.payload.data,
        ];
      })
      .addCase(addMedicalRecord.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(updateMedicalRecord.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateMedicalRecord.fulfilled, (state, action) => {
        state.isLoading = false;
        state.medicalRecordList = state.medicalRecordList.map((medicalRecord) =>
          medicalRecord._id === action.payload.data._id
            ? { ...medicalRecord, ...action.payload.data }
            : medicalRecord
        );
      })
      .addCase(updateMedicalRecord.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(deleteMedicalRecord.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteMedicalRecord.fulfilled, (state, action) => {
        state.isLoading = false;
        state.medicalRecordList = state.medicalRecordList.filter(
          (medicalRecord) => medicalRecord._id !== action.payload.data._id
        );
      })
      .addCase(deleteMedicalRecord.rejected, (state) => {
        state.isLoading = false;
      });
  },
});
export default MedicalRecordSlice.reducer;
