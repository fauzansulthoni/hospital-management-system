import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import type { MedicineProps } from "../types/medicine";

interface MedicineState {
  isLoading: boolean;
  medicineList: MedicineProps[];
}

const initialState: MedicineState = {
  isLoading: false,
  medicineList: [],
};

export const getAllMedicines = createAsyncThunk(
  "/admin/medicines/",
  async () => {
    const response = await axios.get(
      `http://localhost:5000/api/admin/medicine/`,
      {
        withCredentials: true,
      }
    );
    return response.data;
  }
);

export const addMedicine = createAsyncThunk(
  "/admin/medicine/add",
  async (formData: MedicineProps) => {
    const response = await axios.post(
      "http://localhost:5000/api/admin/medicine/",
      formData,
      {
        withCredentials: true,
      }
    );
    return response.data;
  }
);

export const deleteMedicine = createAsyncThunk(
  "/admin/medicine/delete",
  async (id: string) => {
    const response = await axios.delete(
      `http://localhost:5000/api/admin/medicine/${id}`,
      {
        withCredentials: true,
      }
    );
    return response?.data;
  }
);

export const updateMedicine = createAsyncThunk(
  "/admin/medicine/update",
  async (formData: MedicineProps) => {
    const { _id } = formData;
    const response = await axios.put(
      `http://localhost:5000/api/admin/medicine/${_id}`,
      formData,
      {
        withCredentials: true,
      }
    );
    return response?.data;
  }
);

const MedicineSlice = createSlice({
  name: "medicine",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllMedicines.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAllMedicines.fulfilled, (state, action) => {
        state.isLoading = false;
        state.medicineList = action.payload.data;
      })
      .addCase(getAllMedicines.rejected, (state) => {
        state.isLoading = false;
        state.medicineList = [];
      })
      .addCase(addMedicine.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addMedicine.fulfilled, (state, action) => {
        state.isLoading = false;
        state.medicineList = [...state.medicineList, action.payload.data];
      })
      .addCase(addMedicine.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(updateMedicine.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateMedicine.fulfilled, (state, action) => {
        state.isLoading = false;
        state.medicineList = state.medicineList.map((medicine) =>
          medicine._id === action.payload.data._id
            ? { ...medicine, ...action.payload.data }
            : medicine
        );
      })
      .addCase(updateMedicine.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(deleteMedicine.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteMedicine.fulfilled, (state, action) => {
        state.isLoading = false;
        state.medicineList = state.medicineList.filter(
          (medicine) => medicine._id !== action.payload.data._id
        );
      })
      .addCase(deleteMedicine.rejected, (state) => {
        state.isLoading = false;
      });
  },
});
export default MedicineSlice.reducer;
