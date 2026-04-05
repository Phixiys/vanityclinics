import { createSlice } from "@reduxjs/toolkit"
import { fetchAboutUs, fetchBlogCategories, fetchBlogs, fetchHeadingName, fetchInsightsSkinCare, fetchWhyBookWithUs } from "../actions/blogsActions";

const initialState = {
    isLoading: false,
    blogList: [],
    about_us: {},
    book_with_us: {},
    heading_name: [],
    insights_skin_care: [],
    blog_categories: []
}

const blogSlice = createSlice({
    name: "Auth",
    initialState,
    extraReducers: (builder) => {
        // fetch-traetment
        builder.addCase(fetchBlogs.pending, (state, action) => {
            state.isLoading = true;
        });
        builder.addCase(fetchBlogs.fulfilled, (state, action) => {
            const { data } = action.payload || []
            state.blogList = data || []
            state.isLoading = false;
        });
        builder.addCase(fetchBlogs.rejected, (state, action) => {
            state.isLoading = false;
        });

        // fetchAboutUs
        builder.addCase(fetchAboutUs.pending, (state, action) => {
            state.isLoading = true;
        });
        builder.addCase(fetchAboutUs.fulfilled, (state, action) => {
            const { data } = action.payload || {}
            state.about_us = data || {}
            state.isLoading = false;
        });
        builder.addCase(fetchAboutUs.rejected, (state, action) => {
            state.isLoading = false;
        });

        // fetchWhyBookWithUs
        builder.addCase(fetchWhyBookWithUs.pending, (state, action) => {
            state.isLoading = true;
        });
        builder.addCase(fetchWhyBookWithUs.fulfilled, (state, action) => {
            const { data } = action.payload || {}
            state.book_with_us = data || {}
            state.isLoading = false;
        });
        builder.addCase(fetchWhyBookWithUs.rejected, (state, action) => {
            state.isLoading = false;
        });

        // fetchHeadingName
        builder.addCase(fetchHeadingName.pending, (state, action) => {
            state.isLoading = true;
        });
        builder.addCase(fetchHeadingName.fulfilled, (state, action) => {
            const { data } = action.payload || []
            state.heading_name = data || []
            state.isLoading = false;
        });
        builder.addCase(fetchHeadingName.rejected, (state, action) => {
            state.isLoading = false;
        });

        // fetchInsightsSkinCare
        builder.addCase(fetchInsightsSkinCare.pending, (state, action) => {
            state.isLoading = true;
        });
        builder.addCase(fetchInsightsSkinCare.fulfilled, (state, action) => {
            const { data } = action.payload || []
            state.insights_skin_care = data || []
            state.isLoading = false;
        });
        builder.addCase(fetchInsightsSkinCare.rejected, (state, action) => {
            state.isLoading = false;
        });

        // fetchBlogCategories
        builder.addCase(fetchBlogCategories.pending, (state, action) => {
            state.isLoading = true;
        });
        builder.addCase(fetchBlogCategories.fulfilled, (state, action) => {
            const { data } = action.payload || []
            state.blog_categories = data || []
            state.isLoading = false;
        });
        builder.addCase(fetchBlogCategories.rejected, (state, action) => {
            state.isLoading = false;
        });
    }
})

export default blogSlice.reducer