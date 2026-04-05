import { API_REQUEST } from ".";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { pipSaveProfile, pipSetAccessToken } from "../../auth/Pip";
import {
  loginEndPointURL,
  signupEndPointURL,
  forgotPasswordEndPointURL,
  changePasswordEndPointURL,
  getHeroBannerDetailsdataEndPointURL,
  getProfileEndPointURL,
  sendSupportDataEndPointURL,
  BookAppointmentEndPointURL,
  updateUserEndPointURL,
  getTermsAPI,
  getPrivacyAPI,
  getAdminDataAPI,
  getReviewsOfTreatmentENDPOINTURL,
  getAllBookingDataENDPOINTURL,
  getMetaTagsENDPOINTURL,
  getDashboardTreatmentENDPOINTURL,
} from "../../routes/BackendRoutes";

export const userSignUp = createAsyncThunk("auth-signup", async (props) => {
  const { payload, callback } = props;
  try {
    const response = await API_REQUEST({
      url: signupEndPointURL,
      method: "POST",
      data: payload,
    });
    callback(response);
    return response;
  } catch (error) {
    callback(null, error);
  }
});

export const userLogin = createAsyncThunk("auth-login", async (props) => {
  const { payload, callback } = props;
  try {
    const response = await API_REQUEST({
      url: loginEndPointURL,
      method: "POST",
      data: payload,
    });
    pipSetAccessToken(response?.data?.token);
    pipSaveProfile(response?.data?.user);
    callback(response);
    return response;
  } catch (error) {
    callback(null, error);
  }
});

export const userForgotPassword = createAsyncThunk(
  "auth-forgot-password",
  async (props) => {
    const { payload, callback } = props;
    try {
      const response = await API_REQUEST({
        url: forgotPasswordEndPointURL,
        method: "POST",
        data: payload,
      });
      callback(response);
      return response;
    } catch (error) {
      callback(null, error);
    }
  }
);

export const userChangePassword = createAsyncThunk(
  "auth-change-password",
  async (props) => {
    const { payload, callback } = props;
    try {
      const response = await API_REQUEST({
        url: changePasswordEndPointURL,
        method: "POST",
        data: payload,
      });

      if (callback) callback(response, null);
      return response;
    } catch (error) {
      console.error("Error during password change:", error);
      if (callback) callback(null, error);
    }
  }
);

export const updateUserData = createAsyncThunk(
  "updateUserData",
  async (props) => {
    const { payload, callback } = props;
    try {
      const response = await API_REQUEST({
        url: updateUserEndPointURL,
        method: "POST",
        data: payload,
      });
      return callback(response);
    } catch (error) {
      callback(null, error);
    }
  }
);

// export const userChangePassword = createAsyncThunk("change-password", async (props) => {
//     const { payload, callback } = props;
//     try {
//         const response = await API_REQUEST({
//             url: changePasswordEndPointURL,
//             method: "POST",
//             data: payload,
//         });
//         callback(response);
//         return response;
//     } catch (error) {
//         callback(null, error);
//     }
// });

export const getProfileData = createAsyncThunk("get-profile", async (props) => {
  try {
    const response = await API_REQUEST({
      url: getProfileEndPointURL,
      method: "GET",
      isErrorToast: false,
    });
    pipSaveProfile(response?.data);
    return response;
  } catch (error) {
    console.log(error);
  }
});

export const getHeroBannerDetail = createAsyncThunk(
  "get-hero-banner",
  async (props) => {
    const { payload } = props;
    try {
      const response = await API_REQUEST({
        url: getHeroBannerDetailsdataEndPointURL,
        method: "GET",
        params: payload,
        isErrorToast: false,
      });
      return response;
    } catch (error) {
      console.log(error);
    }
  }
);

// get_hero_banner_details
// export const getHeroBannerDetail = createAsyncThunk("get-HeroBanner", async (props) => {
//     const { payload, callback } = props;
//     try {
//         const response = await API_REQUEST({
//             url: getHeroBannerDetailsdataEndPointURL,
//             method: "GET",
//             data: payload,
//         });
//         callback(response);
//         return response;
//     } catch (error) {
//         callback(null, error);
//     }
// });

export const supportSendData = createAsyncThunk(
  "support-user",
  async (props) => {
    const { payload, callback } = props;
    try {
      const response = await API_REQUEST({
        url: sendSupportDataEndPointURL,
        method: "POST",
        data: payload,
      });
      callback(response);
      return response;
    } catch (error) {
      callback(null, error);
    }
  }
);

export const bookAppointment = createAsyncThunk(
  "book-Appointment",
  async (props) => {
    const { payload, callback } = props;
    try {
      const response = await API_REQUEST({
        url: BookAppointmentEndPointURL,
        method: "POST",
        data: payload,
      });
      callback(response);
      return response;
    } catch (error) {
      callback(null, error);
    }
  }
);

// fetch-privacy
export const fetchPrivacy = createAsyncThunk("fetch-privacy", async () => {
  try {
    const response = await API_REQUEST({
      url: getPrivacyAPI,
      method: "GET",
      isErrorToast: false,
    });
    return response;
  } catch (error) {
    console.log("error");
  }
});
// fetch-terms
export const fetchTerms = createAsyncThunk("fetch-terms", async () => {
  try {
    const response = await API_REQUEST({
      url: getTermsAPI,
      method: "GET",
      isErrorToast: false,
    });
    return response;
  } catch (error) {
    console.log("error");
  }
});

// fetch-admin-data
export const fetchAdminData = createAsyncThunk("fetch-admin-data", async () => {
  try {
    const response = await API_REQUEST({
      url: getAdminDataAPI,
      method: "GET",
      isErrorToast: false,
    });
    return response;
  } catch (error) {
    console.log("error");
  }
});

// fetch reviews
export const fetchTreatmentReview = createAsyncThunk(
  "fetch-treatment-review",
  async () => {
    try {
      const response = await API_REQUEST({
        url: getReviewsOfTreatmentENDPOINTURL,
        method: "GET",
        isErrorToast: false,
      });
      return response;
    } catch (error) {
      console.log("error");
    }
  }
);

export const getAllBookingData = createAsyncThunk(
  "get-booking-data",
  async (props) => {
    try {
      const response = await API_REQUEST({
        url: getAllBookingDataENDPOINTURL,
        method: "GET",
        isErrorToast: false,
      });
      pipSaveProfile(response?.data);
      return response;
    } catch (error) {
      console.log(error);
    }
  }
);

// Fetch Meta Tags
export const getMetaTagsData = createAsyncThunk(
  "get-meta-tags",
  async (props) => {
    try {
      const { payload } = props;
      const response = await API_REQUEST({
        url: getMetaTagsENDPOINTURL + payload,
        method: "GET",
        isErrorToast: false,
      });
      return response;
    } catch (error) {
      console.log(error);
    }
  }
);

// DashBoard Treatment
export const fetchDashboardTreatmentData = createAsyncThunk(
  "fetch-dashboard-treatment",
  async () => {
    try {
      const response = await API_REQUEST({
        url: getDashboardTreatmentENDPOINTURL,
        method: "GET",
        isErrorToast: false,
      });
      return response;
    } catch (error) {
      console.log("error");
    }
  }
);
