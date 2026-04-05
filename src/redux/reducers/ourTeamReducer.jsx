import { createSlice } from "@reduxjs/toolkit";
import { fetchOurTeam } from "../actions/ourTeamAction";
import { getOurTeamDetail } from "../actions/ourTeamAction";

const initialState = {
  isLoading: false,
  our_team_deatils: {},
  ourTeamList: [],
};

const maintainedSlice = createSlice({
  name: "maintainedSlice",
  initialState: initialState,
  reducers: {},
  extraReducers: (builder) => {
    // fetch-traetment
    builder.addCase(fetchOurTeam.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(fetchOurTeam.fulfilled, (state, action) => {
      const { data } = action.payload || [];
      state.ourTeamList = data || [];
      state.isLoading = false;
    });
    builder.addCase(fetchOurTeam.rejected, (state, action) => {
      state.isLoading = false;
    });

    //ourTeam Detail

    builder.addCase(getOurTeamDetail.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getOurTeamDetail.fulfilled, (state, action) => {
      const { data } = action.payload ?? {};
      state.our_team_deatils = data ?? {};
      state.isLoading = false;
    });
    builder.addCase(getOurTeamDetail.rejected, (state, action) => {
      state.isLoading = false;
    });
  },
});

export default maintainedSlice.reducer;
