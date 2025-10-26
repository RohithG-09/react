import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Box, TextField, Button, Typography, ToggleButtonGroup, ToggleButton, Paper } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';

function LoginSignup() {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [role, setRole] = useState("user");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = e => {
    e.preventDefault();
    if (!email || !pass) {
      setError("Email and password required.");
      return;
    }
    localStorage.setItem("auth", JSON.stringify({ email, role }));
    navigate("/dashboard");
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={6} sx={{ p: 4, mt: 4 }}>
        <Typography variant="h4" align="center" gutterBottom>
          {isSignup ? "Sign Up" : "Login"}
        </Typography>
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
          <TextField
            fullWidth
            label="Email"
            type="email"
            margin="normal"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <TextField
            fullWidth
            label="Password"
            type="password"
            margin="normal"
            value={pass}
            onChange={e => setPass(e.target.value)}
          />
          {isSignup && (
            <Box sx={{ my: 2 }}>
              <Typography>Role:</Typography>
              <ToggleButtonGroup
                color="primary"
                exclusive
                value={role}
                onChange={(e, value) => setRole(value)}
                sx={{ mt: 1 }}
              >
                <ToggleButton value="user"><PersonIcon /> User</ToggleButton>
                <ToggleButton value="admin"><AdminPanelSettingsIcon /> Admin</ToggleButton>
              </ToggleButtonGroup>
            </Box>
          )}
          <Button variant="contained" color="primary" fullWidth type="submit" sx={{ mt: 2 }}>
            {isSignup ? "Sign Up" : "Login"}
          </Button>
          {error && <Typography color="error" sx={{ mt: 2 }}>{error}</Typography>}
        </Box>
        <Button
          onClick={() => setIsSignup(!isSignup)}
          fullWidth
          sx={{ mt: 3 }}
        >
          {isSignup ? "Back to Login" : "New user? Sign up"}
        </Button>
      </Paper>
    </Container>
  );
}

export default LoginSignup;
