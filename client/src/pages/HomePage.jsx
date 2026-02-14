import * as React from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Paper,
} from "@mui/material";
import {
  AccountBalance,
  TrendingUp,
  Security,
  Insights,
} from "@mui/icons-material";

export default function HomePage() {
  return (
    <>
      {/* HERO SECTION */}
      <Box
        sx={{
          minHeight: "90vh",
          display: "flex",
          alignItems: "center",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
        }}
      >
        <Container maxWidth="md">
          <Box textAlign="center">
            <AccountBalance sx={{ fontSize: 80, mb: 2 }} />

            <Typography
              variant="h2"
              sx={{ fontWeight: 800, mb: 2 }}
            >
              Welcome to MoneyMap
            </Typography>

            <Typography
              variant="h6"
              sx={{ opacity: 0.9, mb: 4 }}
            >
              An automated expense tracker that helps you
              manage, analyze, and control your finances
              effortlessly.
            </Typography>

            <Box>
              <Button
                variant="contained"
                size="large"
                href="/register"
                sx={{
                  mr: 2,
                  px: 4,
                  py: 1.5,
                  fontSize: "1rem",
                  fontWeight: 600,
                  backgroundColor: "#fff",
                  color: "#667eea",
                  "&:hover": {
                    backgroundColor: "#f1f1f1",
                  },
                }}
              >
                Get Started
              </Button>

              <Button
                variant="outlined"
                size="large"
                href="/login"
                sx={{
                  px: 4,
                  py: 1.5,
                  fontSize: "1rem",
                  fontWeight: 600,
                  color: "white",
                  borderColor: "white",
                  "&:hover": {
                    borderColor: "#eee",
                  },
                }}
              >
                Learn More
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* FEATURES SECTION */}
      <Box sx={{ py: 8, backgroundColor: "#f9f9f9" }}>
        <Container maxWidth="lg">
          <Typography
            variant="h4"
            textAlign="center"
            fontWeight={700}
            mb={6}
          >
            Why Choose MoneyMap?
          </Typography>

          <Grid container spacing={4}>
            {[
              {
                icon: <TrendingUp sx={{ fontSize: 50, color: "#667eea" }} />,
                title: "Smart Tracking",
                desc: "Automatically track and categorize your daily expenses.",
              },
              {
                icon: <Insights sx={{ fontSize: 50, color: "#667eea" }} />,
                title: "Insightful Analytics",
                desc: "Visualize your spending with clear charts and reports.",
              },
              {
                icon: <Security sx={{ fontSize: 50, color: "#667eea" }} />,
                title: "Secure & Private",
                desc: "Your financial data is encrypted and fully protected.",
              },
            ].map((item, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Paper
                  elevation={6}
                  sx={{
                    p: 4,
                    textAlign: "center",
                    borderRadius: 3,
                    height: "100%",
                  }}
                >
                  {item.icon}
                  <Typography
                    variant="h6"
                    fontWeight={700}
                    mt={2}
                    mb={1}
                  >
                    {item.title}
                  </Typography>
                  <Typography color="text.secondary">
                    {item.desc}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA SECTION */}
      <Box
        sx={{
          py: 6,
          textAlign: "center",
          background:
            "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
          color: "white",
        }}
      >
        <Typography variant="h4" fontWeight={700} mb={2}>
          Start Managing Your Money Today
        </Typography>

        <Button
          variant="contained"
          size="large"
          href="/register"
          sx={{
            mt: 2,
            px: 5,
            py: 1.5,
            fontWeight: 600,
            backgroundColor: "#fff",
            color: "#667eea",
          }}
        >
          Create Free Account
        </Button>
      </Box>

      {/* FOOTER */}
      <Box sx={{ py: 3, textAlign: "center" }}>
        <Typography variant="body2" color="text.secondary">
          © 2026 MoneyMap. All rights reserved.
        </Typography>
      </Box>
    </>
  );
}
