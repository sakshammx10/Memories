import React from "react";
import {
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Button,
  Typography,
  Box,
  Avatar,
  Chip,
  IconButton,
  Tooltip,
} from "@mui/material";
import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";
import ThumbUpOutlinedIcon from "@mui/icons-material/ThumbUpOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import moment from "moment";
import { useDispatch } from "react-redux";
import { likePost, deletePost } from "../../../actions/posts";
import "./styles.css";

const Post = ({ post, setCurrentId }) => {
  const dispatch = useDispatch();

  const user = JSON.parse(localStorage.getItem("profile"));
  const userId = user?.result?._id || user?.result?.sub;

  const hasLikedPost = post.likes?.find((like) => like === userId);
  const isCreator = userId && (userId === post.creator || userId === post?.creator?._id);

  const fallbackImage =
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80";

  // Normalize tags array (split if string, filter empty)
  const tagsList = Array.isArray(post.tags)
    ? post.tags
    : typeof post.tags === "string"
    ? post.tags.split(",")
    : [];

  return (
    <Card
      className="post-card"
      elevation={0}
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        borderRadius: 4,
        background: "rgba(255, 255, 255, 0.95)",
        border: "1px solid rgba(226, 232, 240, 0.9)",
        boxShadow: "0 10px 25px -5px rgba(15, 23, 42, 0.05)",
        overflow: "hidden",
        position: "relative",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: "0 22px 35px -10px rgba(99, 102, 241, 0.18), 0 10px 20px -5px rgba(15, 23, 42, 0.04)",
          borderColor: "rgba(99, 102, 241, 0.3)",
        },
      }}
    >
      {/* Top Image Banner with Overlay */}
      <Box sx={{ position: "relative", overflow: "hidden", pt: "56.25%" }}>
        <CardMedia
          component="img"
          image={post.selectedFile || fallbackImage}
          alt={post.title}
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.5s ease",
            "&:hover": {
              transform: "scale(1.05)",
            },
          }}
        />

        {/* Gradient Shadow Overlay */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(15, 23, 42, 0.75) 0%, rgba(15, 23, 42, 0) 60%)",
            pointerEvents: "none",
          }}
        />

        {/* Creator Info Overlay */}
        <Box
          sx={{
            position: "absolute",
            top: 14,
            left: 14,
            display: "flex",
            alignItems: "center",
            gap: 1.2,
          }}
        >
          <Avatar
            sx={{
              width: 34,
              height: 34,
              bgcolor: "rgba(255, 255, 255, 0.25)",
              backdropFilter: "blur(8px)",
              border: "1px solid rgba(255, 255, 255, 0.5)",
              color: "#fff",
              fontWeight: 700,
              fontSize: "0.85rem",
            }}
          >
            {post.name?.charAt(0)?.toUpperCase() || "M"}
          </Avatar>
          <Box>
            <Typography
              variant="subtitle2"
              sx={{ color: "#fff", fontWeight: 700, lineHeight: 1.2, textShadow: "0 1px 3px rgba(0,0,0,0.5)" }}
            >
              {post.name || "Anonymous"}
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "rgba(255, 255, 255, 0.8)", fontSize: "0.72rem" }}
            >
              {moment(post.createdAt).fromNow()}
            </Typography>
          </Box>
        </Box>

        {/* Edit Button (Only visible to post creator) */}
        {isCreator && (
          <Box sx={{ position: "absolute", top: 12, right: 12 }}>
            <Tooltip title="Edit Memory">
              <IconButton
                size="small"
                onClick={() => setCurrentId(post._id)}
                sx={{
                  color: "#fff",
                  background: "rgba(15, 23, 42, 0.4)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  "&:hover": {
                    background: "rgba(99, 102, 241, 0.9)",
                  },
                }}
              >
                <EditOutlinedIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        )}
      </Box>

      {/* Card Body */}
      <CardContent sx={{ p: 2.5, pb: 1, flexGrow: 1 }}>
        {/* Tags Chips */}
        {tagsList.length > 0 && (
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8, mb: 1.5 }}>
            {tagsList.map((tag, index) => {
              const cleanTag = tag.trim().replace(/^#/, "");
              if (!cleanTag) return null;
              return (
                <Chip
                  key={index}
                  label={`#${cleanTag}`}
                  size="small"
                  sx={{
                    background: "rgba(99, 102, 241, 0.08)",
                    color: "#4f46e5",
                    fontWeight: 600,
                    fontSize: "0.72rem",
                    borderRadius: 2,
                    height: 22,
                  }}
                />
              );
            })}
          </Box>
        )}

        {/* Title */}
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            color: "#0f172a",
            lineHeight: 1.3,
            mb: 1,
            overflow: "hidden",
            textOverflow: "ellipsis",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
          }}
        >
          {post.title}
        </Typography>

        {/* Message */}
        <Typography
          variant="body2"
          sx={{
            color: "#64748b",
            lineHeight: 1.6,
            overflow: "hidden",
            textOverflow: "ellipsis",
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
          }}
        >
          {post.message}
        </Typography>
      </CardContent>

      {/* Footer Actions */}
      <CardActions
        sx={{
          px: 2.5,
          py: 1.5,
          pt: 0,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid rgba(241, 245, 249, 0.8)",
        }}
      >
        {/* Like Button */}
        <Button
          size="small"
          disabled={!user?.result}
          onClick={() => dispatch(likePost(post._id))}
          startIcon={
            hasLikedPost ? (
              <ThumbUpAltIcon sx={{ color: "#ec4899" }} />
            ) : (
              <ThumbUpOutlinedIcon sx={{ color: "#64748b" }} />
            )
          }
          sx={{
            fontWeight: 700,
            fontSize: "0.82rem",
            color: hasLikedPost ? "#ec4899" : "#475569",
            background: hasLikedPost ? "rgba(236, 72, 153, 0.08)" : "transparent",
            borderRadius: 3,
            px: 1.5,
            py: 0.5,
            "&:hover": {
              background: hasLikedPost ? "rgba(236, 72, 153, 0.15)" : "rgba(99, 102, 241, 0.08)",
            },
          }}
        >
          {post.likes?.length || 0} {post.likes?.length === 1 ? "Like" : "Likes"}
        </Button>

        {/* Delete Button (Only for creator) */}
        {isCreator && (
          <Tooltip title="Delete Memory">
            <IconButton
              size="small"
              onClick={() => dispatch(deletePost(post._id))}
              sx={{
                color: "#94a3b8",
                "&:hover": {
                  color: "#ef4444",
                  background: "rgba(239, 68, 68, 0.08)",
                },
              }}
            >
              <DeleteOutlineIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        )}
      </CardActions>
    </Card>
  );
};

export default Post;
