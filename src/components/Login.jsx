import { Box, TextField, Button, Typography } from "@mui/material";
import LoginIcon from "@mui/icons-material/Login";

function Login() {
  return (
    <Box
      sx={{
        width: 350,
        mx: "auto",      // center horizontally
        mt: 10,          // margin top
        p: 4,            // padding
        boxShadow: 3,
        borderRadius: 2,
      }}
    >
      {/* Title */}
      <Typography variant="h5" align="center" gutterBottom>
        Login
      </Typography>

      {/* Email */}
      <TextField
        label="Email"
        type="email"
        fullWidth
        margin="normal"
      />

      {/* Password */}
      <TextField
        label="Password"
        type="password"
        fullWidth
        margin="normal"
      />

      {/* Login Button */}
      <Button
        variant="contained"
        fullWidth
        startIcon={<LoginIcon />}
        sx={{ mt: 2 }}
      >
        Login
      </Button>
    </Box>
  );
}

export default Login;
