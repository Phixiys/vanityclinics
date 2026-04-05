import authReducer from "./reducers/authReducer";
import blogReducer from "./reducers/blogReducer";
import { configureStore } from "@reduxjs/toolkit";
import blogsReducer from "./reducers/blogsReducer";
import ourTeamReducer from "./reducers/ourTeamReducer";
import treatmentReducer from "./reducers/treatmentReducer";

const store = configureStore({
    reducer: {
        authReducer,
        blogsReducer,
        blogReducer,
        treatmentReducer,
        ourTeamReducer
    },
});

export default store;