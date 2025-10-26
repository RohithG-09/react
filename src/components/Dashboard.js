import React from "react";
import { Container, Paper, Typography } from "@mui/material";
import UserPanel from "./UserPanel";
import AdminPanel from "./AdminPanel";

function Dashboard() {
  const stored = localStorage.getItem("auth");
  if (!stored) return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Paper elevation={6} sx={{ p: 4 }}>
        <Typography variant="h6">Please log in first.</Typography>
      </Paper>
    </Container>
  );
  const { email, role } = JSON.parse(stored);

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Paper elevation={6} sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>
          Welcome, {email}!
        </Typography>
        <Typography variant="h6" gutterBottom>
          Your role: {role}
        </Typography>
        {role === "user" ? <UserPanel email={email} /> : <AdminPanel email={email} />}
      </Paper>
    </Container>
  );
}

export default Dashboard;
