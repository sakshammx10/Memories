import React, { useState, useEffect } from "react";
import {
  TextField,
  Button,
  Typography,
  Paper,
  Box,
  IconButton,
  Tooltip,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import FileBase from "react-file-base64";
import AddPhotoAlternateOutlinedIcon from "@mui/icons-material/AddPhotoAlternateOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import EditNoteIcon from "@mui/icons-material/EditNote";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { createPost, updatePost } from "../../actions/posts";
import "./styles.css";

const Form = ({ currentId, setCurrentId }) => {
  const dispatch = useDispatch();
  const user = JSON.parse(localStorage.getItem("profile"));

  const [postData, setPostData] = useState({
    title: "",
    message: "",
    tags: "",
    selectedFile: "",
  });

  const post = useSelector((state) =>
    currentId ? state.posts.posts?.find((p) => p._id === currentId) : null
  );

  useEffect(() => {
    if (post) {
      setPostData({
        ...post,
        tags: Array.isArray(post.tags) ? post.tags.join(",") : post.tags || "",
      });
    }
  }, [post]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Clean tags
    const formattedTags = typeof postData.tags === "string"
      ? postData.tags.split(",").map((t) => t.trim()).filter(Boolean)
      : postData.tags;

    const finalPost = {
      ...postData,
      tags: formattedTags,
      name: user?.result?.name,
    };

    if (currentId) {
      dispatch(updatePost(currentId, finalPost));
    } else {
      dispatch(createPost(finalPost));
    }

    clear();
  };

  const clear = () => {
    setCurrentId(null);
    setPostData({ title: "", message: "", tags: "", selectedFile: "" });
  };

  // If user is not authenticated
  if (!user?.result?.name) {
    return (
      <Paper
        elevation={0}
        sx={{
          p: 4,
          textAlign: "center",
          background: "rgba(255, 255, 255, 0.9)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(226, 232, 240, 0.9)",
          borderRadius: 4,
          boxShadow: "0 10px 25px -5px rgba(15, 23, 42, 0.05)",
        }}
      >
        <Box
          sx={{
            width: 52,
            height: 52,
            borderRadius: "50%",
            bgcolor: "rgba(99, 102, 241, 0.1)",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 2,
          }}
        >
          <LockOutlinedIcon sx={{ color: "primary.main", fontSize: 26 }} />
        </Box>
        <Typography variant="h6" sx={{ fontWeight: 700, color: "#1e293b", mb: 1 }}>
          Create Your Memory
        </Typography>
        <Typography variant="body2" sx={{ color: "#64748b", mb: 3 }}>
          Please sign in to publish your own memories and like other people's posts.
        </Typography>
        <Button
          component={Link}
          to="/auth"
          variant="contained"
          fullWidth
          sx={{
            py: 1.2,
            fontWeight: 700,
            background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
            borderRadius: 3,
          }}
        >
          Sign In Now
        </Button>
      </Paper>
    );
  }

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        background: "rgba(255, 255, 255, 0.92)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(226, 232, 240, 0.9)",
        borderRadius: 4,
        boxShadow: "0 10px 25px -5px rgba(15, 23, 42, 0.05)",
      }}
    >
      <form autoComplete="off" noValidate onSubmit={handleSubmit}>
        {/* Form Header */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 2 }}>
          <Box
            sx={{
              width: 38,
              height: 38,
              borderRadius: 2.5,
              background: currentId
                ? "linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)"
                : "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {currentId ? (
              <EditNoteIcon sx={{ color: "#fff", fontSize: 22 }} />
            ) : (
              <AutoAwesomeIcon sx={{ color: "#fff", fontSize: 20 }} />
            )}
          </Box>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700, color: "#0f172a", lineHeight: 1.2 }}>
              {currentId ? "Edit Memory" : "Create Memory"}
            </Typography>
            <Typography variant="caption" sx={{ color: "#64748b" }}>
              {currentId ? "Update your shared story" : "Capture and share this moment"}
            </Typography>
          </Box>
        </Box>

        {/* Input Fields */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField
            name="title"
            variant="outlined"
            label="Memory Title"
            fullWidth
            required
            size="small"
            value={postData.title}
            onChange={(e) => setPostData({ ...postData, title: e.target.value })}
            placeholder="e.g., Road trip to Manali"
          />

          <TextField
            name="message"
            variant="outlined"
            label="Story / Description"
            fullWidth
            multiline
            rows={3}
            size="small"
            value={postData.message}
            onChange={(e) => setPostData({ ...postData, message: e.target.value })}
            placeholder="Tell everyone what made this moment special..."
          />

          <TextField
            name="tags"
            variant="outlined"
            label="Tags (comma separated)"
            fullWidth
            size="small"
            value={postData.tags}
            onChange={(e) => setPostData({ ...postData, tags: e.target.value })}
            placeholder="travel, sunset, family"
          />

          {/* Styled Photo Upload Area */}
          <Box
            sx={{
              p: 2,
              borderRadius: 3,
              border: "1px dashed #cbd5e1",
              background: "#f8fafc",
              textAlign: "center",
              position: "relative",
              transition: "all 0.2s ease",
              "&:hover": { borderColor: "#6366f1", background: "#f1f5f9" },
            }}
          >
            {postData.selectedFile ? (
              <Box sx={{ position: "relative" }}>
                <Box
                  component="img"
                  src={postData.selectedFile}
                  alt="preview"
                  sx={{
                    width: "100%",
                    height: 140,
                    objectFit: "cover",
                    borderRadius: 2,
                    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                  }}
                />
                <Tooltip title="Remove photo">
                  <IconButton
                    size="small"
                    onClick={() => setPostData({ ...postData, selectedFile: "" })}
                    sx={{
                      position: "absolute",
                      top: 6,
                      right: 6,
                      bgcolor: "rgba(15, 23, 42, 0.7)",
                      color: "#fff",
                      "&:hover": { bgcolor: "#ef4444" },
                    }}
                  >
                    <DeleteOutlineIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Box>
            ) : (
              <Box>
                <AddPhotoAlternateOutlinedIcon sx={{ color: "#94a3b8", fontSize: 32, mb: 0.5 }} />
                <Typography variant="body2" sx={{ fontWeight: 600, color: "#475569", mb: 0.5 }}>
                  Add a Photo
                </Typography>
                <Typography variant="caption" sx={{ color: "#94a3b8", display: "block", mb: 1 }}>
                  PNG, JPG, or GIF up to 30MB
                </Typography>
                <div className="file-base-wrapper">
                  <FileBase
                    type="file"
                    multiple={false}
                    onDone={({ base64 }) =>
                      setPostData({ ...postData, selectedFile: base64 })
                    }
                  />
                </div>
              </Box>
            )}
          </Box>

          {/* Submit & Clear Buttons */}
          <Button
            variant="contained"
            size="large"
            type="submit"
            fullWidth
            disabled={!postData.title}
            sx={{
              mt: 1,
              py: 1.2,
              fontWeight: 700,
              borderRadius: 3,
              background: currentId
                ? "linear-gradient(135deg, #ec4899 0%, #db2777 100%)"
                : "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
              boxShadow: "0 8px 20px -4px rgba(99, 102, 241, 0.4)",
            }}
          >
            {currentId ? "Update Memory" : "Publish Memory"}
          </Button>

          <Button
            variant="text"
            size="small"
            onClick={clear}
            fullWidth
            sx={{ color: "#94a3b8", fontWeight: 600, "&:hover": { color: "#64748b" } }}
          >
            Clear Fields
          </Button>
        </Box>
      </form>
    </Paper>
  );
};

export default Form;
