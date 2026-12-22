// Auth reducer — manages the logged-in user in global state
const authReducer = (state = { authData: null }, action) => {
  switch (action.type) {
    case "AUTH":
      // Store user profile in localStorage so it persists across page refreshes
      localStorage.setItem("profile", JSON.stringify({ ...action?.payload }));
      return { ...state, authData: action?.payload };

    case "LOGOUT":
      // Clear localStorage and reset auth state
      localStorage.clear();
      return { ...state, authData: null };

    default:
      return state;
  }
};

export default authReducer;
