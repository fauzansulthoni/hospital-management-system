import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import type { PatientProps } from "../types/patient";

interface PatientState {
  isLoading: boolean;
  patientList: PatientProps[];
  patientDetail: PatientProps | null;
}

const initialState: PatientState = {
  isLoading: false,
  patientList: [],
  patientDetail: null,
};

export const getAllPatients = createAsyncThunk("/admin/patients/", async () => {
  const response = await axios.get(`http://localhost:5000/api/admin/patient/`, {
    withCredentials: true,
  });
  return response.data;
});

export const getPatientDetail = createAsyncThunk(
  "/admin/patient/detail",
  async (id: string) => {
    const response = await axios.get(
      `http://localhost:5000/api/admin/patient/detail/${id}`,
      {
        withCredentials: true,
      }
    );
    return response.data;
  }
);

export const addPatient = createAsyncThunk(
  "/admin/patient/add",
  async (formData: PatientProps) => {
    const response = await axios.post(
      "http://localhost:5000/api/admin/patient/",
      formData
    );
    return response.data;
  }
);

export const deletePatient = createAsyncThunk(
  "/admin/patient/delete",
  async (id: string) => {
    const response = await axios.delete(
      `http://localhost:5000/api/admin/patient/${id}`,
      {
        withCredentials: true,
      }
    );
    return response?.data;
  }
);

export const updatePatient = createAsyncThunk(
  "/admin/patient/update",
  async (formData: PatientProps) => {
    const { _id } = formData;
    const response = await axios.put(
      `http://localhost:5000/api/admin/patient/${_id}`,
      formData,
      {
        withCredentials: true,
      }
    );
    return response?.data;
  }
);

const PatientSlice = createSlice({
  name: "patient",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllPatients.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAllPatients.fulfilled, (state, action) => {
        state.isLoading = false;
        state.patientList = action.payload.data;
      })
      .addCase(getAllPatients.rejected, (state) => {
        state.isLoading = false;
        state.patientList = [];
      })
      .addCase(getPatientDetail.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getPatientDetail.fulfilled, (state, action) => {
        state.isLoading = false;
        state.patientDetail = { ...action.payload.data };
      })
      .addCase(getPatientDetail.rejected, (state) => {
        state.isLoading = false;
        state.patientDetail = null;
      })
      .addCase(addPatient.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addPatient.fulfilled, (state, action) => {
        state.isLoading = false;
        state.patientList = action.payload.success
          ? [...state.patientList, action.payload.data]
          : state.patientList;
      })
      .addCase(addPatient.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(updatePatient.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updatePatient.fulfilled, (state, action) => {
        state.isLoading = false;
        state.patientList = state.patientList.map((patient) =>
          patient._id === action.payload.data._id
            ? { ...patient, ...action.payload.data }
            : patient
        );
      })
      .addCase(updatePatient.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(deletePatient.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deletePatient.fulfilled, (state, action) => {
        state.isLoading = false;
        state.patientList = state.patientList.filter(
          (patient) => patient._id !== action.payload.data._id
        );
      })
      .addCase(deletePatient.rejected, (state) => {
        state.isLoading = false;
      });
  },
});
export default PatientSlice.reducer;
