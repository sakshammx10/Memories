import React, { useState, useEffect } from "react";
import {
  AppBar,
  Typography,
  Toolbar,
  Button,
  Avatar,
  Box,
  Container,
  Chip,
} from "@mui/material";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { jwtDecode as decode } from "jwt-decode";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import LogoutIcon from "@mui/icons-material/Logout";
import LoginIcon from "@mui/icons-material/Login";
import memoriesLogo from "../../images/memories.png";
import "./styles.css";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(JSON.parse(localStorage.getItem("profile")));

  const logout = () => {
    dispatch({ type: "LOGOUT" });
    navigate("/auth");
    setUser(null);
  };

  useEffect(() => {
    const token = user?.token;

    if (token) {
      try {
        const decodedToken = decode(token);
        if (decodedToken.exp * 1000 < Date.now()) logout();
      } catch (err) {
        logout();
      }
    }

    setUser(JSON.parse(localStorage.getItem("profile")));
  }, [location]);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      className="navbar-appbar"
      sx={{
        background: "rgba(255, 255, 255, 0.85)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(226, 232, 240, 0.8)",
        mb: 4,
        top: 0,
        zIndex: 1100,
      }}
    >
      <Container maxWidth="xl">
        <Toolbar
          disableGutters
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            py: 1.5,
          }}
        >
          {/* Brand Logo & Title */}
          <Box
            component={Link}
            to="/posts"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              textDecoration: "none",
            }}
          >
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: 3,
                background: "linear-gradient(135deg, #6366f1 0%, #ec4899 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 8px 16px -4px rgba(99, 102, 241, 0.4)",
              }}
            >
              <AutoAwesomeIcon sx={{ color: "#fff", fontSize: 24 }} />
            </Box>

            <Box>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  background: "linear-gradient(135deg, #1e1b4b 0%, #4338ca 50%, #ec4899 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  lineHeight: 1.1,
                }}
              >
                Memories
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: "#94a3b8",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  fontSize: "0.65rem",
                }}
              >
                Share Your Story
              </Typography>
            </Box>
          </Box>

          {/* User Profile / Auth Action */}
          <Box disableGutters>
            {user?.result ? (
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.2,
                    background: "rgba(241, 245, 249, 0.8)",
                    border: "1px solid rgba(226, 232, 240, 0.9)",
                    px: 1.5,
                    py: 0.6,
                    borderRadius: 8,
                  }}
                >
                  <Avatar
                    alt={user.result.name}
                    src={user.result.imageUrl}
                    sx={{
                      width: 34,
                      height: 34,
                      bgcolor: "primary.main",
                      background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                      fontSize: "0.9rem",
                      fontWeight: 700,
                    }}
                  >
                    {user.result.name?.charAt(0)?.toUpperCase()}
                  </Avatar>

                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: 700,
                      color: "#1e293b",
                      display: { xs: "none", sm: "block" },
                    }}
                  >
                    {user.result.name}
                  </Typography>
                </Box>

                <Button
                  variant="outlined"
                  color="error"
                  size="small"
                  onClick={logout}
                  startIcon={<LogoutIcon />}
                  sx={{
                    borderRadius: 3,
                    borderColor: "rgba(239, 68, 68, 0.3)",
                    color: "#ef4444",
                    "&:hover": {
                      borderColor: "#ef4444",
                      background: "rgba(239, 68, 68, 0.05)",
                    },
                  }}
                >
                  Logout
                </Button>
              </Box>
            ) : (
              <Button
                component={Link}
                to="/auth"
                variant="contained"
                startIcon={<LoginIcon />}
                sx={{
                  background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
                  boxShadow: "0 8px 18px -4px rgba(99, 102, 241, 0.4)",
                  borderRadius: 3,
                  px: 3,
                  py: 1,
                  fontWeight: 700,
                }}
              >
                Sign In
              </Button>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;
