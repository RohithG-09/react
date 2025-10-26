import React, { useState } from "react";
import { Box, Typography, TextField, Button, List, ListItem, ListItemText, Chip, Paper } from "@mui/material";

const initialRequests = [
  { id: 1, status: "approved", details: "Car creation for Nano" },
  { id: 2, status: "pending", details: "Car ownership change" }
];

function UserPanel({ email }) {
  const [requests, setRequests] = useState(initialRequests);
  const [newReq, setNewReq] = useState("");

  const handleSubmit = e => {
    e.preventDefault();
    if (!newReq) return;
    setRequests([
      ...requests,
      { id: requests.length + 1, status: "pending", details: newReq }
    ]);
    setNewReq("");
  };

  return (
    <Paper elevation={3} sx={{ p: 3, mt: 3 }}>
      <Typography variant="h5">User Panel</Typography>
      <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", gap: 2, mt: 2 }}>
        <TextField
          type="text"
          label="Type your request (e.g. create car)"
          value={newReq}
          onChange={e => setNewReq(e.target.value)}
          fullWidth
        />
        <Button type="submit" variant="contained" disabled={!newReq}>Submit Request</Button>
      </Box>
      <Typography variant="h6" sx={{ mt: 3 }}>Your Requests:</Typography>
      <List>
        {requests.map(req => (
          <ListItem key={req.id} secondaryAction={<Chip label={req.status} color={req.status === "approved" ? "success" : req.status === "pending" ? "warning" : "error"} />} >
            <ListItemText primary={req.details} />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
}

export default UserPanel;
