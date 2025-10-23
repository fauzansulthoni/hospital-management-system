import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import type { AppointmentProps } from "../types/appointment";

interface AppointmentState {
  isLoading: boolean;
  appointmentList: AppointmentProps[];
  appointmentListFiltered: {
    items: AppointmentProps[];
    total: number;
  };
}

const initialState: AppointmentState = {
  isLoading: false,
  appointmentList: [],
  appointmentListFiltered: {
    items: [],
    total: 0,
  },
};

export const getAllAppointments = createAsyncThunk(
  "/admin/appointments/",
  async () => {
    const response = await axios.get(
      `http://localhost:5000/api/admin/appointment/`,
      {
        withCredentials: true,
      }
    );
    return response.data;
  }
);

type Filter = {
  startDateRaw?: string;
  endDateRaw?: string;
  page?: number;
  limit?: number;
  doctorId?: string;
  patientId?: string;
  status?: string;
};

export const getFilteredAppointments = createAsyncThunk(
  "/admin/appointments/filtered",
  async (filter: Filter) => {
    const response = await axios.post(
      `http://localhost:5000/api/doctor/appointment/filtered`,
      filter,
      {
        withCredentials: true,
      }
    );
    return response.data;
  }
);

export const addAppointment = createAsyncThunk(
  "/admin/appointment/add",
  async (formData: AppointmentProps) => {
    const response = await axios.post(
      "http://localhost:5000/api/admin/appointment/",
      formData
    );
    return response.data;
  }
);

export const deleteAppointment = createAsyncThunk(
  "/admin/appointment/delete",
  async (id: string) => {
    const response = await axios.delete(
      `http://localhost:5000/api/admin/appointment/${id}`,
      {
        withCredentials: true,
      }
    );
    return response?.data;
  }
);

export const updateAppointment = createAsyncThunk(
  "/admin/appointment/update",
  async (formData: Partial<AppointmentProps> & { _id: string }) => {
    const { _id } = formData;
    const { ...updateFields } = formData;
    const response = await axios.put(
      `http://localhost:5000/api/admin/appointment/${_id}`,
      updateFields,
      {
        withCredentials: true,
      }
    );

    return response?.data;
  }
);

const AppointmentSlice = createSlice({
  name: "appointment",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllAppointments.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAllAppointments.fulfilled, (state, action) => {
        state.isLoading = false;
        state.appointmentList = action.payload.data;
      })
      .addCase(getAllAppointments.rejected, (state) => {
        state.isLoading = false;
        state.appointmentList = [];
      })
      .addCase(getFilteredAppointments.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getFilteredAppointments.fulfilled, (state, action) => {
        const { items, total } = action.payload.data;
        state.isLoading = false;
        state.appointmentListFiltered = { items, total };
      })
      .addCase(getFilteredAppointments.rejected, (state) => {
        state.isLoading = false;
        state.appointmentListFiltered = { items: [], total: 0 };
      })
      .addCase(addAppointment.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addAppointment.fulfilled, (state, action) => {
        state.isLoading = false;
        state.appointmentList = [...state.appointmentList, action.payload.data];
      })
      .addCase(addAppointment.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(updateAppointment.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateAppointment.fulfilled, (state, action) => {
        state.isLoading = false;
        state.appointmentList = state.appointmentList.map((appointment) =>
          appointment._id === action.payload.data._id
            ? { ...appointment, ...action.payload.data }
            : appointment
        );
      })
      .addCase(updateAppointment.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(deleteAppointment.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteAppointment.fulfilled, (state, action) => {
        state.isLoading = false;
        state.appointmentList = state.appointmentList.filter(
          (appointment) => appointment._id !== action.payload.data._id
        );
      })
      .addCase(deleteAppointment.rejected, (state) => {
        state.isLoading = false;
      });
  },
});
export default AppointmentSlice.reducer;
