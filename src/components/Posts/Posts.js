import React from "react";
import { Grid, Box, Typography, Skeleton, Button } from "@mui/material";
import { useSelector } from "react-redux";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import Post from "./Post/Post";
import "./styles.css";

const Posts = ({ setCurrentId }) => {
  const { posts } = useSelector((state) => state.posts);

  // If loading or state not yet initialized
  if (!posts) {
    return (
      <Grid container spacing={3}>
        {[1, 2, 3, 4].map((item) => (
          <Grid key={item} item xs={12} sm={6}>
            <Skeleton
              variant="rectangular"
              height={360}
              sx={{ borderRadius: 4, bgcolor: "rgba(226, 232, 240, 0.6)" }}
            />
          </Grid>
        ))}
      </Grid>
    );
  }

  // If posts array is empty
  if (posts.length === 0) {
    return (
      <Box
        sx={{
          p: 6,
          textAlign: "center",
          background: "rgba(255, 255, 255, 0.8)",
          backdropFilter: "blur(12px)",
          borderRadius: 4,
          border: "1px dashed rgba(203, 213, 225, 0.8)",
          boxShadow: "0 4px 12px rgba(0,0,0,0.03)",
        }}
      >
        <Box
          sx={{
            width: 56,
            height: 56,
            borderRadius: "50%",
            bgcolor: "rgba(99, 102, 241, 0.1)",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 2,
          }}
        >
          <AutoAwesomeIcon sx={{ color: "primary.main", fontSize: 30 }} />
        </Box>
        <Typography variant="h6" sx={{ fontWeight: 700, color: "#1e293b", mb: 0.5 }}>
          No memories posted yet
        </Typography>
        <Typography variant="body2" sx={{ color: "#64748b", maxWidth: 360, mx: "auto" }}>
          Share your favorite photo, adventure, or life moment using the form on the right!
        </Typography>
      </Box>
    );
  }

  return (
    <Grid container alignItems="stretch" spacing={3}>
      {posts.map((post) => (
        <Grid key={post._id} item xs={12} sm={6}>
          <Post post={post} setCurrentId={setCurrentId} />
        </Grid>
      ))}
    </Grid>
  );
};

export default Posts;
