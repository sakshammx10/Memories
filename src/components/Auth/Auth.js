import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Avatar,
  Button,
  Paper,
  Grid,
  Typography,
  Container,
  Box,
  Alert,
  CircularProgress,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import LockOpenIcon from "@mui/icons-material/LockOpen";
import HowToRegIcon from "@mui/icons-material/HowToReg";
import Input from "./Input";
import { signin, signup } from "../../actions/auth";
import "./styles.css";

const initialState = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const Auth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState(initialState);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errorMessage) setErrorMessage("");
  };

  const handleShowPassword = () => setShowPassword((prev) => !prev);

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (isSignup) {
      if (formData.password !== formData.confirmPassword) {
        setErrorMessage("Passwords do not match. Please re-enter.");
        return;
      }
      dispatch(signup(formData, navigate, setErrorMessage, setLoading));
    } else {
      dispatch(signin(formData, navigate, setErrorMessage, setLoading));
    }
  };

  const switchMode = () => {
    setIsSignup((prev) => !prev);
    setShowPassword(false);
    setErrorMessage("");
  };

  return (
    <Container component="main" maxWidth="xs" sx={{ mt: { xs: 4, md: 6 }, mb: 8 }}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, sm: 4 },
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          background: "rgba(255, 255, 255, 0.9)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(226, 232, 240, 0.9)",
          borderRadius: 4,
          boxShadow: "0 20px 40px -15px rgba(99, 102, 241, 0.12), 0 10px 20px -5px rgba(15, 23, 42, 0.05)",
        }}
      >
        {/* Glowing Top Icon */}
        <Box
          sx={{
            width: 52,
            height: 52,
            borderRadius: 3,
            background: isSignup
              ? "linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)"
              : "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 2,
            boxShadow: isSignup
              ? "0 8px 20px -4px rgba(236, 72, 153, 0.4)"
              : "0 8px 20px -4px rgba(99, 102, 241, 0.4)",
          }}
        >
          {isSignup ? (
            <HowToRegIcon sx={{ color: "#fff", fontSize: 28 }} />
          ) : (
            <LockOutlinedIcon sx={{ color: "#fff", fontSize: 28 }} />
          )}
        </Box>

        <Typography variant="h5" sx={{ fontWeight: 800, color: "#0f172a", mb: 0.5 }}>
          {isSignup ? "Create an Account" : "Welcome Back"}
        </Typography>

        <Typography variant="body2" sx={{ color: "#64748b", mb: 3, textAlign: "center" }}>
          {isSignup
            ? "Join Memories to share your unforgettable moments"
            : "Sign in to access and manage your memories"}
        </Typography>

        {/* Error Alert Message */}
        {errorMessage && (
          <Alert
            severity="error"
            onClose={() => setErrorMessage("")}
            sx={{
              width: "100%",
              mb: 2.5,
              borderRadius: 3,
              fontWeight: 500,
              fontSize: "0.875rem",
            }}
          >
            {errorMessage}
          </Alert>
        )}

        <form onSubmit={handleSubmit} style={{ width: "100%" }}>
          <Grid container spacing={2}>
            {isSignup && (
              <>
                <Input
                  name="firstName"
                  label="First Name"
                  handleChange={handleChange}
                  autoFocus
                  half
                  icon={<PersonOutlineIcon fontSize="small" />}
                />
                <Input
                  name="lastName"
                  label="Last Name"
                  handleChange={handleChange}
                  half
                  icon={<PersonOutlineIcon fontSize="small" />}
                />
              </>
            )}

            <Input
              name="email"
              label="Email Address"
              handleChange={handleChange}
              type="email"
              icon={<MailOutlineIcon fontSize="small" />}
            />

            <Input
              name="password"
              label="Password"
              handleChange={handleChange}
              type={showPassword ? "text" : "password"}
              handleShowPassword={handleShowPassword}
              icon={<LockOpenIcon fontSize="small" />}
            />

            {isSignup && (
              <Input
                name="confirmPassword"
                label="Repeat Password"
                handleChange={handleChange}
                type={showPassword ? "text" : "password"}
                handleShowPassword={handleShowPassword}
                icon={<LockOpenIcon fontSize="small" />}
              />
            )}
          </Grid>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={loading}
            sx={{
              mt: 3,
              mb: 2,
              py: 1.3,
              fontSize: "0.95rem",
              fontWeight: 700,
              borderRadius: 3,
              background: isSignup
                ? "linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)"
                : "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
              boxShadow: isSignup
                ? "0 10px 24px -4px rgba(236, 72, 153, 0.4)"
                : "0 10px 24px -4px rgba(99, 102, 241, 0.4)",
              "&:hover": {
                background: isSignup
                  ? "linear-gradient(135deg, #db2777 0%, #e11d48 100%)"
                  : "linear-gradient(135deg, #4f46e5 0%, #4338ca 100%)",
              },
            }}
          >
            {loading ? (
              <CircularProgress size={24} sx={{ color: "#fff" }} />
            ) : isSignup ? (
              "Create Account"
            ) : (
              "Sign In"
            )}
          </Button>

          <Box sx={{ display: "flex", justifyContent: "center", mt: 1 }}>
            <Button
              onClick={switchMode}
              sx={{
                color: "#6366f1",
                fontWeight: 600,
                fontSize: "0.875rem",
                "&:hover": { background: "rgba(99, 102, 241, 0.08)" },
              }}
            >
              {isSignup
                ? "Already have an account? Sign In"
                : "Don't have an account? Create one"}
            </Button>
          </Box>
        </form>
      </Paper>
    </Container>
  );
};

export default Auth;
