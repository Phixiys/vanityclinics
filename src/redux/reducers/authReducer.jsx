import { createSlice } from "@reduxjs/toolkit";
import {
  userSignUp,
  userLogin,
  userForgotPassword,
  userChangePassword,
  updateUserData,
  getHeroBannerDetail,
  getProfileData,
  supportSendData,
  bookAppointment,
  fetchTerms,
  fetchPrivacy,
  fetchAdminData,
  fetchTreatmentReview,
  getAllBookingData,
  getMetaTagsData,
  fetchDashboardTreatmentData,
} from "../actions/authActions";

const initialState = {
  isLoading: false,
  isToggle: false,
  blogList: [],
  BannerDetails: {},
  dashBoardData: {},
  adminDetail: {},
  user_profile: [],
  fcm: "",
  notificationData: [],
  treatmentReviews: [],
  bookingData: [],
  metaData: {},
  dashboardTreatmentList: [],
};

export const authSlice = createSlice({
  name: "Auth",
  initialState: initialState,
  reducers: {
    saveFcmToken: (state, acton) => {
      state.fcm = acton?.payload;
    },
    toggleChange: (state, action) => {
      state.isToggle = action?.payload;
    },
  },
  extraReducers: (builder) => {
    // userSignUp
    builder.addCase(userSignUp.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(userSignUp.fulfilled, (state, action) => {
      state.isLoading = false;
    });
    builder.addCase(userSignUp.rejected, (state, action) => {
      state.isLoading = false;
    });

    // userLogin
    builder.addCase(userLogin.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(userLogin.fulfilled, (state, action) => {
      state.isLoading = false;
    });
    builder.addCase(userLogin.rejected, (state, action) => {
      state.isLoading = false;
    });

    //forgetPassword

    builder.addCase(userForgotPassword.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(userForgotPassword.fulfilled, (state, action) => {
      state.isLoading = false;
    });
    builder.addCase(userForgotPassword.rejected, (state, action) => {
      state.isLoading = false;
    });

    //change Password

    builder.addCase(userChangePassword.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(userChangePassword.fulfilled, (state, action) => {
      state.isLoading = false;
    });
    builder.addCase(userChangePassword.rejected, (state, action) => {
      state.isLoading = false;
    });

    //update User

    builder.addCase(updateUserData.pending, (state) => {
      state.isLoading = true; // Set isLoading to true when the API request is pending
    });
    builder.addCase(updateUserData.fulfilled, (state, action) => {
      state.isLoading = false; // Set isLoading to false when the request is fulfilled
      state.user_profile = action.payload; // Store the updated user profile
    });
    builder.addCase(updateUserData.rejected, (state, action) => {
      state.isLoading = false; // Set isLoading to false if the request fails
      state.error = action.error; // Store the error message
    });

    // getBussinessProfileData
    builder.addCase(getProfileData.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getProfileData.fulfilled, (state, action) => {
      const { data } = action?.payload || [];
      state.user_profile = data ?? [];
      state.isLoading = false;
    });
    builder.addCase(getProfileData.rejected, (state, action) => {
      state.isLoading = false;
    });

    builder.addCase(getHeroBannerDetail.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getHeroBannerDetail.fulfilled, (state, action) => {
      const { data } = action?.payload || {};
      state.BannerDetails = data || {};
      state.isLoading = false;
    });
    builder.addCase(getHeroBannerDetail.rejected, (state, action) => {
      state.isLoading = false;
    });

    // supportSendData
    builder.addCase(supportSendData.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(supportSendData.fulfilled, (state, action) => {
      state.isLoading = false;
    });
    builder.addCase(supportSendData.rejected, (state, action) => {
      state.isLoading = false;
    });

    // bookAppointment
    builder
      .addCase(bookAppointment.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(bookAppointment.fulfilled, (state, action) => {
        state.isLoading = false;
        state.supportData = action.payload;
      })
      .addCase(bookAppointment.rejected, (state) => {
        state.isLoading = false;
      });

    // fetch-privacy
    builder.addCase(fetchPrivacy.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(fetchPrivacy.fulfilled, (state, action) => {
      const { data } = action.payload ?? {};
      state.privacyDetail = data?.description ?? {};
      state.isLoading = false;
    });
    builder.addCase(fetchPrivacy.rejected, (state, action) => {
      state.isLoading = false;
    });

    //fetch-treatment-detail
    builder.addCase(fetchTerms.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(fetchTerms.fulfilled, (state, action) => {
      const { data } = action.payload ?? {};
      state.termsDetail = data?.description ?? {};
      state.isLoading = false;
    });
    builder.addCase(fetchTerms.rejected, (state, action) => {
      state.isLoading = false;
    });
    //fetch-treatment-detail
    builder.addCase(fetchAdminData.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(fetchAdminData.fulfilled, (state, action) => {
      const { data } = action.payload ?? {};
      state.adminDetail = data ?? {};
      state.isLoading = false;
    });
    builder.addCase(fetchAdminData.rejected, (state, action) => {
      state.isLoading = false;
    });

    // fetchTreatmentReview
    builder.addCase(fetchTreatmentReview.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(fetchTreatmentReview.fulfilled, (state, action) => {
      const { data } = action.payload ?? [];
      state.treatmentReviews = data ?? [];
      state.isLoading = false;
    });
    builder.addCase(fetchTreatmentReview.rejected, (state, action) => {
      state.isLoading = false;
    });

    // getAllBookingData
    builder.addCase(getAllBookingData.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getAllBookingData.fulfilled, (state, action) => {
      const { data } = action.payload ?? [];
      state.bookingData = data ?? [];
      state.isLoading = false;
    });
    builder.addCase(getAllBookingData.rejected, (state, action) => {
      state.isLoading = false;
    });

    // getMetaTagsData
    builder.addCase(getMetaTagsData.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getMetaTagsData.fulfilled, (state, action) => {
      const { data } = action.payload ?? {};
      state.metaData = data ?? {};
      state.isLoading = false;
    });
    builder.addCase(getMetaTagsData.rejected, (state, action) => {
      state.isLoading = false;
    });

    // fetchDashboardTreatmentData
    builder.addCase(fetchDashboardTreatmentData.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(fetchDashboardTreatmentData.fulfilled, (state, action) => {
      const { data } = action.payload ?? {};
      state.dashboardTreatmentList = data ?? [];
      state.isLoading = false;
    });
    builder.addCase(fetchDashboardTreatmentData.rejected, (state, action) => {
      state.isLoading = false;
    });
  },
});

export const { saveFcmToken, toggleChange } = authSlice.actions;
export default authSlice.reducer;