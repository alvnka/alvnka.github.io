import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import { profile, stats } from "../data/content";
import { palette } from "../theme/theme";

export default function Summary() {
  return (
    <Box
      id="about"
      component="section"
      sx={{
        position: "relative",
        overflow: "hidden",
        px: { xs: 3, sm: 5, md: 7, lg: 10 },
        py: { xs: 8, md: 11 },
        bgcolor: palette.background,
        borderBottom: `1px solid ${palette.outline}`,
        color: palette.navy,
      }}
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1.1fr 0.9fr" },
          gap: { xs: 5, md: 10 },
          alignItems: "end",
        }}
      >
        <Box>
          <Typography
            sx={{
              mb: 2,
              color: palette.blue,
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            01 // Profile
          </Typography>
          <Typography
            component="h2"
            sx={{
              m: 0,
              maxWidth: "12ch",
              fontSize: { xs: "3rem", md: "5.5rem" },
              lineHeight: 0.92,
              letterSpacing: "-0.07em",
            }}
          >
            Built around outcomes.
          </Typography>
        </Box>

        <Stack spacing={3}>
          <Typography sx={{ maxWidth: 560, color: palette.navySoft, lineHeight: 1.75, fontSize: { xs: "1rem", md: "1.12rem" } }}>
            {profile.philosophy}
          </Typography>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              borderTop: `1px solid ${palette.outline}`,
            }}
          >
            {stats.map((stat) => (
              <Box key={stat.label} sx={{ py: 2.5, pr: 2, borderRight: `1px solid ${palette.outline}` }}>
                <Typography sx={{ color: palette.blue, fontSize: { xs: "1.2rem", md: "1.55rem" }, fontWeight: 850, letterSpacing: "-0.04em" }}>
                  {stat.value}
                </Typography>
                <Typography sx={{ mt: 0.5, fontSize: 10, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase" }}>
                  {stat.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Stack>
      </Box>
    </Box>
  );
}
