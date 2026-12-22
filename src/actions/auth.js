import * as api from "../api/index";

// SIGN IN — validates credentials, receives JWT + user data, updates Redux & localStorage
export const signin = (formData, navigate, setError, setLoading) => async (dispatch) => {
  try {
    if (setLoading) setLoading(true);
    if (setError) setError("");
    
    const { data } = await api.signIn(formData);
    
    dispatch({ type: "AUTH", payload: data });
    navigate("/posts");
  } catch (error) {
    console.error("Sign in error:", error);
    const message = error.response?.data?.message || error.message || "Failed to sign in. Please verify your credentials.";
    if (setError) setError(message);
  } finally {
    if (setLoading) setLoading(false);
  }
};

// SIGN UP — creates account, receives JWT + user data, updates Redux & localStorage
export const signup = (formData, navigate, setError, setLoading) => async (dispatch) => {
  try {
    if (setLoading) setLoading(true);
    if (setError) setError("");

    const { data } = await api.signUp(formData);
    
    dispatch({ type: "AUTH", payload: data });
    navigate("/posts");
  } catch (error) {
    console.error("Sign up error:", error);
    const message = error.response?.data?.message || error.message || "Failed to create account. Please try again.";
    if (setError) setError(message);
  } finally {
    if (setLoading) setLoading(false);
  }
};
