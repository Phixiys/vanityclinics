import { API_REQUEST } from ".";
import { createAsyncThunk } from "@reduxjs/toolkit";
import {
    getBlogDetilsdataEndPointURL,
    AddBlogsdataEndPointURL,
    UpdateBlogdataEndPointURL,
    getAllBlogDataEndPointURL,
    deleteBlogEndPointURL,
    getBeforeAfterDetaildataEndPointURL,
    // getBeforeAfterDetail
} from "../../routes/BackendRoutes";


export const getBlogDetails = createAsyncThunk("get_blog_details", async (props) => {
    const { payload } = props;
    try {
        const response = await API_REQUEST({
            url: getBlogDetilsdataEndPointURL + `?blog_id=${payload}`,
            method: "GET",
            isErrorToast: false
            // data: payload,
        });
        return response;
    } catch (error) {
        console.log('error');
    }
});


export const AddBlogs = createAsyncThunk("add_blogs", async (props) => {
    const { payload, callback } = props;
    try {
        const response = await API_REQUEST({
            url: AddBlogsdataEndPointURL,
            method: "POST",
            data: payload,
        });
        return callback(response);
    } catch (error) {
        callback(null, error);
    }
});


export const UpdateBlogData = createAsyncThunk("updateBlogData", async (props) => {
    const { payload, callback } = props;
    try {
        const response = await API_REQUEST({
            url: UpdateBlogdataEndPointURL,
            method: "POST",
            data: payload,
        });
        return callback(response);
    } catch (error) {
        callback(null, error);
    }
});

export const getBlog = createAsyncThunk("get_blog", async () => {
    try {
        const response = await API_REQUEST({
            url: getAllBlogDataEndPointURL,
            method: "GET",
            isErrorToast: false,
        });
        return response;
    } catch (error) {
        console.log('error');
    }
});

export const getBeforeAfterDetail = createAsyncThunk("get-before-after-gallery", async () => {
    try {
        const response = await API_REQUEST({
            url: getBeforeAfterDetaildataEndPointURL,
            method: "GET",
            isErrorToast: false,
        });
        return response;
    } catch (error) {
        console.log('error');
    }
});

export const DeleteBlog = createAsyncThunk("delete_blog", async (props) => {
    const { payload, callback } = props;
    try {
        const response = await API_REQUEST({
            url: deleteBlogEndPointURL,
            method: "POST",
            data: payload,
        });
        return callback(response);
    } catch (error) {
        callback(null, error);
    }
});
