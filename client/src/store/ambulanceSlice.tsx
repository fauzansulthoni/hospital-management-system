import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import type { AmbulanceProps } from "../types/ambulance";

interface AmbulanceState {
  isLoading: boolean;
  ambulanceList: AmbulanceProps[];
}

const initialState: AmbulanceState = {
  isLoading: false,
  ambulanceList: [],
};

export const getAllAmbulances = createAsyncThunk(
  "/admin/ambulances/",
  async () => {
    const response = await axios.get(
      `http://localhost:5000/api/admin/ambulance/`,
      {
        withCredentials: true,
      }
    );
    return response.data;
  }
);

export const addAmbulance = createAsyncThunk(
  "/admin/ambulance/add",
  async (formData: AmbulanceProps) => {
    const response = await axios.post(
      "http://localhost:5000/api/admin/ambulance/",
      formData
    );
    return response.data;
  }
);

export const deleteAmbulance = createAsyncThunk(
  "/admin/ambulance/delete",
  async (id: string) => {
    const response = await axios.delete(
      `http://localhost:5000/api/admin/ambulance/${id}`,
      {
        withCredentials: true,
      }
    );
    return response?.data;
  }
);

export const updateAmbulance = createAsyncThunk(
  "/admin/ambulance/update",
  async (formData: AmbulanceProps) => {
    const { _id } = formData;
    const response = await axios.put(
      `http://localhost:5000/api/admin/ambulance/${_id}`,
      formData,
      {
        withCredentials: true,
      }
    );
    return response?.data;
  }
);

const AmbulanceSlice = createSlice({
  name: "ambulance",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllAmbulances.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAllAmbulances.fulfilled, (state, action) => {
        state.isLoading = false;
        state.ambulanceList = action.payload.data;
      })
      .addCase(getAllAmbulances.rejected, (state) => {
        state.isLoading = false;
        state.ambulanceList = [];
      })
      .addCase(addAmbulance.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addAmbulance.fulfilled, (state, action) => {
        state.isLoading = false;
        state.ambulanceList = [...state.ambulanceList, action.payload.data];
      })
      .addCase(addAmbulance.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(updateAmbulance.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateAmbulance.fulfilled, (state, action) => {
        state.isLoading = false;
        state.ambulanceList = state.ambulanceList.map((ambulance) =>
          ambulance._id === action.payload.data._id
            ? { ...ambulance, ...action.payload.data }
            : ambulance
        );
      })
      .addCase(updateAmbulance.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(deleteAmbulance.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteAmbulance.fulfilled, (state, action) => {
        state.isLoading = false;
        state.ambulanceList = state.ambulanceList.filter(
          (ambulance) => ambulance._id !== action.payload.data._id
        );
      })
      .addCase(deleteAmbulance.rejected, (state) => {
        state.isLoading = false;
      });
  },
});
export default AmbulanceSlice.reducer;
