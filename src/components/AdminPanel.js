import React, { useState } from "react";
import { Box, Typography, List, ListItem, ListItemText, Chip, Button, Stack, Paper } from "@mui/material";

const initRequests = [
  { id: 1, user: "user1@email.com", details: "Car creation: Nano", status: "pending" },
  { id: 2, user: "user2@email.com", details: "Ownership change", status: "pending" }
];

function AdminPanel({ email }) {
  const [requests, setRequests] = useState(initRequests);

  const handleAction = (id, action) => {
    setRequests(requests.map(req =>
      req.id === id ? { ...req, status: action } : req
    ));
  };

  return (
    <Paper elevation={3} sx={{ p: 3, mt: 3 }}>
      <Typography variant="h5">Admin Panel</Typography>
      <Typography sx={{ mt: 2 }} variant="h6">Approve or Reject User Requests:</Typography>
      <List>
        {requests.map(req => (
          <ListItem key={req.id} secondaryAction={<Chip label={req.status} color={req.status === "approved" ? "success" : req.status === "pending" ? "warning" : "error"} />}>
            <ListItemText
              primary={`${req.user}: ${req.details}`}
              secondary={req.status === "pending" ? (
                <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                  <Button onClick={() => handleAction(req.id, "approved")} variant="contained" color="success" size="small">
                    Approve
                  </Button>
                  <Button onClick={() => handleAction(req.id, "rejected")} variant="contained" color="error" size="small">
                    Reject
                  </Button>
                </Stack>
              ) : null}
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
}

export default AdminPanel;
