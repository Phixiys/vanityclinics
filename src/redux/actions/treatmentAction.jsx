import { API_REQUEST } from ".";
import { createAsyncThunk } from "@reduxjs/toolkit";
import {
    filterTreatmentDataENDPOINTURL,
    getAllCategoriestagsENDPOINTURL,
    getAllMainCategoriesENDPOINTURL,
    getAllTreatmentAreaENDPOINTURL,
    getAllTreatmentFAQDataEndPointURL, getAllTreatmentKeyDataEndPointURL, getAllTreatmentOfferDataEndPointURL, getAllTreatmentTypeENDPOINTURL, getExploreCatogeryDatEndPointURL, getTreatmentOfferDetailDataEndPointURL,
} from "../../routes/BackendRoutes";

// fetch-blogs
export const fetchTreatment = createAsyncThunk("fetch-treatment", async () => {
    try {
        const response = await API_REQUEST({
            url: getAllTreatmentOfferDataEndPointURL,
            method: "GET",
            isErrorToast: false,
        });
        return response;
    } catch (error) {
        console.log('error');
    }
});

export const getTreatmentDetails = createAsyncThunk("get_treatment_details", async (props) => {
    const { payload } = props;
    try {
        const response = await API_REQUEST({
            url: getTreatmentOfferDetailDataEndPointURL + `?treatment_id=${payload}`,
            method: "GET",
            isErrorToast: false
            // data: payload,
        });
        return response;
    } catch (error) {
        console.log('error');
    }
});

export const fetchExploreCategory = createAsyncThunk("fetch-explore-category", async () => {
    try {
        const response = await API_REQUEST({
            url: getExploreCatogeryDatEndPointURL,
            method: "GET",
            isErrorToast: false,
        });
        return response;
    } catch (error) {
        console.log('error');
    }
});

// getAllTreatmentKeyDataEndPointURL
export const fetchTreatmentKeyData = createAsyncThunk("fetch-tratment-key", async () => {
    try {
        const response = await API_REQUEST({
            url: getAllTreatmentKeyDataEndPointURL,
            method: "GET",
            isErrorToast: false,
        });
        return response;
    } catch (error) {
        console.log('error');
    };
});

export const fetchTreatmentFAQData = createAsyncThunk("fetch-tratment-faq", async () => {
    try {
        const response = await API_REQUEST({
            url: getAllTreatmentFAQDataEndPointURL,
            method: "GET",
            isErrorToast: false,
        });
        return response;
    } catch (error) {
        console.log('error');
    }
});

// Categories
export const getMainCategoriesData = createAsyncThunk("fetch-main-category", async () => {
    try {
        const response = await API_REQUEST({
            url: getAllMainCategoriesENDPOINTURL,
            method: "GET",
            isErrorToast: false,
        });
        return response;
    } catch (error) {
        console.log('error');
    }
});

export const getMainCategoriesTagsData = createAsyncThunk("fetch-main-category-tags", async () => {
    try {
        const response = await API_REQUEST({
            url: getAllCategoriestagsENDPOINTURL,
            method: "GET",
            isErrorToast: false,
        });
        return response;
    } catch (error) {
        console.log('error');
    }
});

export const getCategoriesTypeData = createAsyncThunk("fetch-category-type", async () => {
    try {
        const response = await API_REQUEST({
            url: getAllTreatmentTypeENDPOINTURL,
            method: "GET",
            isErrorToast: false,
        });
        return response;
    } catch (error) {
        console.log('error');
    }
});

export const getCategoriesAreaData = createAsyncThunk("fetch-category-area", async () => {
    try {
        const response = await API_REQUEST({
            url: getAllTreatmentAreaENDPOINTURL,
            method: "GET",
            isErrorToast: false,
        });
        return response;
    } catch (error) {
        console.log('error');
    }
});

export const filterTreatmentData = createAsyncThunk("filter-treatment-data", async (props) => {
    const { params } = props;
    try {
        const response = await API_REQUEST({
            url: filterTreatmentDataENDPOINTURL,
            method: "GET",
            params,
            isErrorToast: false,
        });
        return response;
    } catch (error) {
        console.log('error');
    }
});