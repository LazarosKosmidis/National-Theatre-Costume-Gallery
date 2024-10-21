import { createSlice } from "@reduxjs/toolkit";

export const loadingReducer = createSlice({
  name: "loading",
  initialState: {
    percentage: 0,
  },
  reducers: {
    changePercentage: (state, action) => {
      state.percentage = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { changePercentage } = loadingReducer.actions;

export default loadingReducer.reducer;
