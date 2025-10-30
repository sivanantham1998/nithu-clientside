import { configureStore, createSlice } from "@reduxjs/toolkit";

export const slicer = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    plus: (state) => {
      state.value += 1;
    },
  },
});

export const { plus } = slicer.actions;

export const store = configureStore({
  reducer: {
    demo: slicer.reducer,
  },
});
