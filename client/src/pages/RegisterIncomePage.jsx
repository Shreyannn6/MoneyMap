import * as React from "react";
import {
  Container,
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  InputAdornment,
  Alert,
  MenuItem,
} from "@mui/material";
import {
  AttachMoney,
  Description,
  Title,
  TrendingUp,
} from "@mui/icons-material";

export default function RegisterIncomePage() {
  const [formData, setFormData] = React.useState({
    title: "",
    amount: "",
    description: "",
  });
  const [errors, setErrors] = React.useState({});
  const [loading, setLoading] = React.useState(false);
  const [successMessage, setSuccessMessage] = React.useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Title validation
    if (formData.title.trim().length < 3) {
      newErrors.title = "Title must be at least 3 characters";
    } else if (formData.title.trim().length > 25) {
      newErrors.title = "Title must not be more than 25 characters";
    } else {
      newErrors.title = "Title is required";
    }

    // Amount validation
    if (!formData.amount) {
      newErrors.amount = "Amount is required";
    } else if (isNaN(formData.amount) || parseFloat(formData.amount) <= 0) {
      newErrors.amount = "Amount must be a positive number";
    }

    // Description validation (optional but min length if provided)
    if (formData.description && formData.description.length < 5) {
      newErrors.description = "Description must be at least 5 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setSuccessMessage("");

    try {
      // API call to Flask backend
      const response = await fetch("http://localhost:5000/api/income/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: formData.title,
          amount: parseFloat(formData.amount),
          description: formData.description,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccessMessage("Income registered successfully!");

        // Clear form
        setFormData({
          title: "",
          amount: "",
          description: "",
        });

        // Optional: Redirect after 2 seconds
        // setTimeout(() => {
        //   window.location.href = "/income-list";
        // }, 2000);
      } else {
        setErrors({
          submit:
            data.message || "Failed to register income. Please try again.",
        });
      }
    } catch (error) {
      console.error("Error:", error);
      setErrors({
        submit: "Unable to connect to server. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: 2,
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={10}
          sx={{
            padding: { xs: 3, sm: 5 },
            borderRadius: 3,
            backgroundColor: "rgba(255, 255, 255, 0.95)",
          }}
        >
          {/* Logo and Title */}
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <TrendingUp
              sx={{
                fontSize: 60,
                color: "#4caf50",
                mb: 1,
              }}
            />
            <Typography
              variant="h4"
              component="h1"
              gutterBottom
              sx={{
                fontWeight: 700,
                color: "#333",
              }}
            >
              Register New Income
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Add a new income source to your account
            </Typography>
          </Box>

          {/* Success Message */}
          {successMessage && (
            <Alert severity="success" sx={{ mb: 3 }}>
              {successMessage}
            </Alert>
          )}

          {/* Error Message */}
          {errors.submit && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {errors.submit}
            </Alert>
          )}

          {/* Income Form */}
          <Box component="form" onSubmit={handleSubmit}>
            {/* Title Field */}
            <TextField
              fullWidth
              label="Income Title"
              name="title"
              type="text"
              placeholder="e.g., Salary, Freelance Project, Bonus"
              value={formData.title}
              onChange={handleChange}
              error={!!errors.title}
              helperText={errors.title}
              margin="normal"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Title color="action" />
                  </InputAdornment>
                ),
              }}
              sx={{ mb: 2 }}
            />

            {/* Amount Field */}
            <TextField
              fullWidth
              label="Amount"
              name="amount"
              type="number"
              placeholder="0.00"
              value={formData.amount}
              onChange={handleChange}
              error={!!errors.amount}
              helperText={errors.amount}
              margin="normal"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <AttachMoney color="action" />
                  </InputAdornment>
                ),
              }}
              inputProps={{
                step: "0.01",
                min: "0",
              }}
              sx={{ mb: 2 }}
            />

            {/* Description Field */}
            <TextField
              fullWidth
              label="Description (Optional)"
              name="description"
              type="text"
              placeholder="Add any additional notes..."
              value={formData.description}
              onChange={handleChange}
              error={!!errors.description}
              helperText={errors.description}
              margin="normal"
              multiline
              rows={4}
              InputProps={{
                startAdornment: (
                  <InputAdornment
                    position="start"
                    sx={{ alignSelf: "flex-start", mt: 2 }}
                  >
                    <Description color="action" />
                  </InputAdornment>
                ),
              }}
              sx={{ mb: 3 }}
            />

            {/* Submit Button */}
            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              disabled={loading}
              sx={{
                py: 1.5,
                fontSize: "1.1rem",
                fontWeight: 600,
                background: "linear-gradient(135deg, #4caf50 0%, #45a049 100%)",
                "&:hover": {
                  background:
                    "linear-gradient(135deg, #45a049 0%, #4caf50 100%)",
                },
                mb: 2,
              }}
            >
              {loading ? "Registering Income..." : "Register Income"}
            </Button>
          </Box>
        </Paper>

        {/* Footer */}
        <Box sx={{ textAlign: "center", mt: 3 }}>
          <Typography variant="body2" sx={{ color: "white" }}>
            © 2026 MoneyMap. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
