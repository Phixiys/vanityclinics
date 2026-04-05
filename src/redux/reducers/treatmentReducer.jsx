import { createSlice } from "@reduxjs/toolkit";
import {
  fetchExploreCategory,
  fetchTreatment,
  fetchTreatmentFAQData,
  fetchTreatmentKeyData,
  filterTreatmentData,
  getCategoriesAreaData,
  getCategoriesTypeData,
  getMainCategoriesData,
  getMainCategoriesTagsData,
  getTreatmentDetails,
} from "../actions/treatmentAction";

const initialState = {
  isLoading: false,
  treatmentList: [],
  treatment_deatils: {},
  privacyDetail: {},
  termsDetail: {},
  all_explore_data: [],
  treatment_key: [],
  treatment_faq: [],
  main_category: [],
  categories_tags: [],
  categories_type: [],
  categories_area: []
};

const treatmentSlice = createSlice({
  name: "Auth",
  initialState,
  extraReducers: (builder) => {
    // fetch-blogs
    builder.addCase(fetchTreatment.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(fetchTreatment.fulfilled, (state, action) => {
      const { data } = action.payload || [];
      state.treatmentList = data || [];
      state.isLoading = false;
    });
    builder.addCase(fetchTreatment.rejected, (state, action) => {
      state.isLoading = false;
    });

    //fetch-treatment-detail
    builder.addCase(getTreatmentDetails.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getTreatmentDetails.fulfilled, (state, action) => {
      const { data } = action.payload ?? {};
      state.treatment_deatils = data ?? {};
      state.isLoading = false;
    });
    builder.addCase(getTreatmentDetails.rejected, (state, action) => {
      state.isLoading = false;
    });

    // fetchExploreCategory
    builder.addCase(fetchExploreCategory.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(fetchExploreCategory.fulfilled, (state, action) => {
      const { data } = action.payload ?? [];
      state.all_explore_data = data ?? [];
      state.isLoading = false;
    });
    builder.addCase(fetchExploreCategory.rejected, (state, action) => {
      state.isLoading = false;
    });

    // fetchTreatmentKeyData
    builder.addCase(fetchTreatmentKeyData.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(fetchTreatmentKeyData.fulfilled, (state, action) => {
      const { data } = action.payload ?? [];
      state.treatment_key = data ?? [];
      state.isLoading = false;
    });
    builder.addCase(fetchTreatmentKeyData.rejected, (state, action) => {
      state.isLoading = false;
    });

    // fetchTreatmentFAQData
    builder.addCase(fetchTreatmentFAQData.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(fetchTreatmentFAQData.fulfilled, (state, action) => {
      const { data } = action.payload ?? [];
      state.treatment_faq = data ?? [];
      state.isLoading = false;
    });
    builder.addCase(fetchTreatmentFAQData.rejected, (state, action) => {
      state.isLoading = false;
    });

    // getMainCategoriesData
    builder.addCase(getMainCategoriesData.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getMainCategoriesData.fulfilled, (state, action) => {
      const { data } = action.payload ?? [];
      state.main_category = data ?? [];
      state.isLoading = false;
    });
    builder.addCase(getMainCategoriesData.rejected, (state, action) => {
      state.isLoading = false;
    });

    // getMainCategoriesTagsData
    builder.addCase(getMainCategoriesTagsData.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getMainCategoriesTagsData.fulfilled, (state, action) => {
      const { data } = action.payload ?? [];
      state.categories_tags = data ?? [];
      state.isLoading = false;
    });
    builder.addCase(getMainCategoriesTagsData.rejected, (state, action) => {
      state.isLoading = false;
    });

    // getCategoriesTypeData
    builder.addCase(getCategoriesTypeData.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getCategoriesTypeData.fulfilled, (state, action) => {
      const { data } = action.payload ?? [];
      state.categories_type = data ?? [];
      state.isLoading = false;
    });
    builder.addCase(getCategoriesTypeData.rejected, (state, action) => {
      state.isLoading = false;
    });

    // getCategoriesAreaData
    builder.addCase(getCategoriesAreaData.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getCategoriesAreaData.fulfilled, (state, action) => {
      const { data } = action.payload ?? [];
      state.categories_area = data ?? [];
      state.isLoading = false;
    });
    builder.addCase(getCategoriesAreaData.rejected, (state, action) => {
      state.isLoading = false;
    });

    // filterTreatmentData
    builder.addCase(filterTreatmentData.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(filterTreatmentData.fulfilled, (state, action) => {
      const { data } = action.payload || [];
      state.treatmentList = data || [];
      state.isLoading = false;
    });
    builder.addCase(filterTreatmentData.rejected, (state, action) => {
      state.isLoading = false;
    });
  },
});

export default treatmentSlice.reducer;
