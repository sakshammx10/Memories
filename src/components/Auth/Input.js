import React from "react";
import { TextField, Grid, InputAdornment, IconButton } from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

const Input = ({
  name,
  handleChange,
  label,
  half,
  autoFocus,
  type,
  handleShowPassword,
  icon,
  value,
}) => (
  <Grid item xs={12} sm={half ? 6 : 12}>
    <TextField
      name={name}
      onChange={handleChange}
      value={value}
      variant="outlined"
      required
      fullWidth
      label={label}
      autoFocus={autoFocus}
      type={type}
      InputProps={{
        startAdornment: icon ? (
          <InputAdornment position="start" sx={{ color: "text.secondary", mr: 0.5 }}>
            {icon}
          </InputAdornment>
        ) : null,
        endAdornment:
          name === "password" || name === "confirmPassword" ? (
            <InputAdornment position="end">
              <IconButton onClick={handleShowPassword} edge="end" size="small">
                {type === "password" ? <Visibility fontSize="small" /> : <VisibilityOff fontSize="small" />}
              </IconButton>
            </InputAdornment>
          ) : null,
      }}
    />
  </Grid>
);

export default Input;
