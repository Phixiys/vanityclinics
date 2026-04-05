import { API_REQUEST } from ".";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { getAllOurTeamDataEndPointURL, getAllOurTeamDetailDataEndPointURL } from "../../routes/BackendRoutes";

// fetch-blogs
export const fetchOurTeam = createAsyncThunk("fetch-Our_Team", async () => {
    try {
        const response = await API_REQUEST({
            url: getAllOurTeamDataEndPointURL,
            method: "GET",
            isErrorToast: false,
        });
        return response;
    } catch (error) {
        console.log('error',error);
    }
});

export const getOurTeamDetail = createAsyncThunk("get-Our-Team_Detail", async () => {
    try {
        const response = await API_REQUEST({
            url: getAllOurTeamDetailDataEndPointURL,
            method: "GET",
            isErrorToast: false,
        });
        return response;
    } catch (error) {
        console.log('error');
    }
});

