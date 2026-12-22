import { combineReducers } from "redux";
import posts from "./posts";
import auth from "./auth";

// Combines all reducers into one root reducer for the store
// store.getState() returns: { posts: [...], auth: { authData: null } }
export default combineReducers({ posts, auth });
