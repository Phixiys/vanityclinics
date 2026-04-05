import { createSlice } from "@reduxjs/toolkit";
import {
  getBlogDetails,
  getBlog,
  AddBlogs,
  UpdateBlogData,
  DeleteBlog,
  getBeforeAfterDetail,
} from "../actions/blogAction";

const initialState = {
  isLoading2: false,
  allBlog: [],
  blog_deatils: {},
  before_and_after_deatils: [],
};

export const maintainedSlice = createSlice({
  name: "maintainedSlice",
  initialState: initialState,
  reducers: {},
  extraReducers: (builder) => {
    // getAllBlog
    builder.addCase(getBlog.pending, (state, action) => {
      state.isLoading2 = true;
    });
    builder.addCase(getBlog.fulfilled, (state, action) => {
      const { data } = action.payload ?? [];
      state.allBlog = data ?? [];
      state.isLoading2 = false;
    });
    builder.addCase(getBlog.rejected, (state, action) => {
      state.isLoading2 = false;
    });

    // getAllBlog
    builder.addCase(getBlogDetails.pending, (state, action) => {
      state.isLoading2 = true;
    });
    builder.addCase(getBlogDetails.fulfilled, (state, action) => {
      const { data } = action.payload ?? {};
      state.blog_deatils = data ?? {};
      state.isLoading2 = false;
    });
    builder.addCase(getBlogDetails.rejected, (state, action) => {
      state.isLoading2 = false;
    });

    // Before And After
    builder.addCase(getBeforeAfterDetail.pending, (state, action) => {
      state.isLoading2 = true;
    });
    builder.addCase(getBeforeAfterDetail.fulfilled, (state, action) => {
      const { data } = action.payload ?? {};
      state.before_and_after_deatils = data ?? [];
      state.isLoading2 = false;
    });
    builder.addCase(getBeforeAfterDetail.rejected, (state, action) => {
      state.isLoading2 = false;
    });

    // AddBlog
    builder.addCase(AddBlogs.pending, (state, action) => {
      state.isLoading2 = true;
    });
    builder.addCase(AddBlogs.fulfilled, (state, action) => {
      state.isLoading2 = false;
    });
    builder.addCase(AddBlogs.rejected, (state, action) => {
      state.isLoading2 = false;
    });

    // UpdateBlog
    builder.addCase(UpdateBlogData.pending, (state, action) => {
      state.isLoading2 = true;
    });
    builder.addCase(UpdateBlogData.fulfilled, (state, action) => {
      state.isLoading2 = false;
    });
    builder.addCase(UpdateBlogData.rejected, (state, action) => {
      state.isLoading2 = false;
    });

    // DeleteBlog
    builder.addCase(DeleteBlog.pending, (state, action) => {
      state.isLoading2 = true;
    });
    builder.addCase(DeleteBlog.fulfilled, (state, action) => {
      state.isLoading2 = false;
    });
    builder.addCase(DeleteBlog.rejected, (state, action) => {
      state.isLoading2 = false;
    });
  },
});

export default maintainedSlice.reducer;
