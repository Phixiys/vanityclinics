import { API_REQUEST } from ".";
import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  fatchBlogCategoriesENDPOINTURL,
  getAboutUsDataEndPointURL,
  getAllBlogDataEndPointURL,
  getAllInsightsSkinCareEndPointURL,
  getHeadingNameEndPointURL,
  getWhyBookWithUsDataEndPointURL,
} from "../../routes/BackendRoutes";

// fetch-blogs
export const fetchBlogs = createAsyncThunk("fetch-blogs", async () => {
  try {
    const response = await API_REQUEST({
      url: getAllBlogDataEndPointURL,
      method: "GET",
      isErrorToast: false,
    });
    return response;
  } catch (error) {
    console.log("error", error);
  }
});

export const fetchAboutUs = createAsyncThunk("fetch-about-us", async () => {
  try {
    const response = await API_REQUEST({
      url: getAboutUsDataEndPointURL,
      method: "GET",
      isErrorToast: false,
    });
    return response;
  } catch (error) {
    console.log("error", error);
  }
});

export const fetchWhyBookWithUs = createAsyncThunk(
  "fetch-why-book-with-us",
  async () => {
    try {
      const response = await API_REQUEST({
        url: getWhyBookWithUsDataEndPointURL,
        method: "GET",
        isErrorToast: false,
      });
      return response;
    } catch (error) {
      console.log("error", error);
    }
  }
);

export const fetchHeadingName = createAsyncThunk(
  "fetch-heading-name",
  async () => {
    try {
      const response = await API_REQUEST({
        url: getHeadingNameEndPointURL,
        method: "GET",
        isErrorToast: false,
      });
      return response;
    } catch (error) {
      console.log("error", error);
    }
  }
);

// getAllInsightsSkinCareEndPointURL

export const fetchInsightsSkinCare = createAsyncThunk(
  "fetch-insights-skin-care",
  async () => {
    try {
      const response = await API_REQUEST({
        url: getAllInsightsSkinCareEndPointURL,
        method: "GET",
        isErrorToast: false,
      });
      return response;
    } catch (error) {
      console.log("error", error);
    }
  }
);

export const fetchBlogCategories = createAsyncThunk(
  "fetch-blog-categories",
  async () => {
    try {
      const response = await API_REQUEST({
        url: fatchBlogCategoriesENDPOINTURL,
        method: "GET",
        isErrorToast: false,
      });
      return response;
    } catch (error) {
      console.log("error", error);
    }
  }
);
