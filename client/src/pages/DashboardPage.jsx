import * as React from "react";
import { Box, Typography } from "@mui/material";
import DashboardNavbar from "../components/DashboardNavbar";

export default function DashboardPage() {
  return (
    <>
      <DashboardNavbar />

      {/* Empty dashboard body for now */}
      <Box sx={{ p: 4 }}>
        <Typography variant="h5" fontWeight={600}>
          Dashboard
        </Typography>

        <Typography color="text.secondary" sx={{ mt: 1 }}>
          Use the navbar to add income or expenses.
        </Typography>
      </Box>
    </>
  );
}
