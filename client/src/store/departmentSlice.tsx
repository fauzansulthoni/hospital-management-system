import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import type { DepartmentProps } from "../types/department";

interface DepartmentState {
  isLoading: boolean;
  departmentList: DepartmentProps[];
}

const initialState: DepartmentState = {
  isLoading: false,
  departmentList: [],
};

export const getAllDepartments = createAsyncThunk(
  "/admin/departments/",
  async () => {
    const response = await axios.get(
      `http://localhost:5000/api/admin/department/`,
      {
        withCredentials: true,
      }
    );
    return response.data;
  }
);

export const addDepartment = createAsyncThunk(
  "/admin/department/add",
  async (formData: DepartmentProps) => {
    const response = await axios.post(
      "http://localhost:5000/api/admin/department/",
      formData
    );
    return response.data;
  }
);

export const deleteDepartment = createAsyncThunk(
  "/admin/department/delete",
  async (id: string) => {
    const response = await axios.delete(
      `http://localhost:5000/api/admin/department/${id}`,
      {
        withCredentials: true,
      }
    );
    return response?.data;
  }
);

export const updateDepartment = createAsyncThunk(
  "/admin/department/update",
  async (formData: DepartmentProps) => {
    const { _id } = formData;
    const response = await axios.put(
      `http://localhost:5000/api/admin/department/${_id}`,
      formData,
      {
        withCredentials: true,
      }
    );
    return response?.data;
  }
);

const DepartmentSlice = createSlice({
  name: "department",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(addDepartment.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addDepartment.fulfilled, (state, action) => {
        state.isLoading = false;
        state.departmentList = [...state.departmentList, action.payload.data];
      })
      .addCase(addDepartment.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(updateDepartment.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateDepartment.fulfilled, (state, action) => {
        state.isLoading = false;
        state.departmentList = state.departmentList.map((department) =>
          department._id === action.payload.data._id
            ? { ...department, ...action.payload.data }
            : department
        );
      })
      .addCase(updateDepartment.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(getAllDepartments.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAllDepartments.fulfilled, (state, action) => {
        state.isLoading = false;
        state.departmentList = action.payload.data;
      })
      .addCase(getAllDepartments.rejected, (state) => {
        state.isLoading = false;
        state.departmentList = [];
      })
      .addCase(deleteDepartment.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteDepartment.fulfilled, (state, action) => {
        state.isLoading = false;
        state.departmentList = state.departmentList.filter(
          (department) => department._id !== action.payload.data._id
        );
      })
      .addCase(deleteDepartment.rejected, (state) => {
        state.isLoading = false;
      });
  },
});
export default DepartmentSlice.reducer;
