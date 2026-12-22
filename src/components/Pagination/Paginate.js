import React from "react";
import { Pagination, PaginationItem, Box } from "@mui/material";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import "./styles.css";

const Paginate = ({ page }) => {
  const { numberOfPages } = useSelector((state) => state.posts);

  if (numberOfPages <= 1) return null;

  return (
    <Box sx={{ display: "flex", justifyContent: "center", py: 1 }}>
      <Pagination
        count={numberOfPages}
        page={Number(page) || 1}
        variant="outlined"
        color="primary"
        shape="rounded"
        renderItem={(item) => (
          <PaginationItem
            {...item}
            component={Link}
            to={`/posts?page=${item.page}`}
            sx={{
              fontWeight: 600,
              borderRadius: 2.5,
              borderColor: "rgba(226, 232, 240, 0.9)",
              "&.Mui-selected": {
                background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
                color: "#fff",
                borderColor: "transparent",
                boxShadow: "0 4px 12px -2px rgba(99, 102, 241, 0.4)",
              },
            }}
          />
        )}
      />
    </Box>
  );
};

export default Paginate;
