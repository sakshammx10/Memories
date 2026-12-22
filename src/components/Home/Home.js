import React, { useState, useEffect } from "react";
import { Container, Grow, Grid, Box, Typography } from "@mui/material";
import { useDispatch } from "react-redux";
import { useLocation } from "react-router-dom";
import { getPosts } from "../../actions/posts";
import Posts from "../Posts/Posts";
import Form from "../Form/form";
import Paginate from "../Pagination/Paginate";
import "./styles.css";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const Home = () => {
  const dispatch = useDispatch();
  const query = useQuery();
  const page = query.get("page") || 1;

  const [currentId, setCurrentId] = useState(null);

  useEffect(() => {
    dispatch(getPosts(page));
  }, [currentId, dispatch, page]);

  return (
    <Grow in timeout={500}>
      <Container maxWidth="xl" disableGutters sx={{ px: { xs: 1, sm: 2 } }}>
        <Grid
          container
          justifyContent="space-between"
          alignItems="flex-start"
          spacing={3}
          sx={{
            flexDirection: { xs: "column-reverse", md: "row" },
          }}
        >
          {/* Feed Column (Left on Desktop, Below on Mobile) */}
          <Grid item xs={12} md={8}>
            <Box sx={{ mb: 3 }}>
              <Typography
                variant="h5"
                sx={{ fontWeight: 800, color: "#0f172a", letterSpacing: "-0.01em" }}
              >
                Community Memories
              </Typography>
              <Typography variant="body2" sx={{ color: "#64748b" }}>
                Explore shared experiences, stories, and photographs from around the world.
              </Typography>
            </Box>

            <Posts setCurrentId={setCurrentId} />

            {/* Pagination at bottom of feed */}
            <Box sx={{ mt: 4, mb: 4 }}>
              <Paginate page={page} />
            </Box>
          </Grid>

          {/* Form Column (Right on Desktop, Sticky) */}
          <Grid
            item
            xs={12}
            md={4}
            sx={{
              position: { md: "sticky" },
              top: { md: 100 },
              width: "100%",
            }}
          >
            <Form currentId={currentId} setCurrentId={setCurrentId} />
          </Grid>
        </Grid>
      </Container>
    </Grow>
  );
};

export default Home;
