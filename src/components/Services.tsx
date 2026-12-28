import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { services } from "../data/content";
import { palette } from "../theme/theme";

export default function Services() {
  return (
    <Box
      id="services"
      component="section"
      sx={{
        bgcolor: palette.ink,
        color: palette.inkText,
        px: { xs: 3, sm: 5, md: 7, lg: 10 },
        py: { xs: 8, md: 12 },
        borderTop: `1px solid ${palette.inkTextTint12}`,
      }}
    >
      <Typography
        component="p"
        sx={{
          m: 0,
          mb: 2,
          color: palette.blue,
          fontSize: 11,
          fontWeight: 800,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
        }}
      >
        02 // Services
      </Typography>

      <Stack
        direction={{ xs: "column", lg: "row" }}
        alignItems={{ xs: "flex-start", lg: "flex-end" }}
        justifyContent="space-between"
        gap={3}
        mb={{ xs: 5, md: 7 }}
      >
        <Typography
          component="h2"
          sx={{
            m: 0,
            maxWidth: "10ch",
            fontSize: { xs: "3.4rem", sm: "5rem", md: "7.5rem" },
            lineHeight: 0.88,
            letterSpacing: "-0.075em",
            textTransform: "uppercase",
          }}
        >
          What I build.
        </Typography>
        <Typography sx={{ maxWidth: 470, mb: 1, color: palette.inkMuted, lineHeight: 1.7 }}>
          A stronger digital presence, a better existing system or a complete product.
          Start with the need you have right now.
        </Typography>
      </Stack>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
          borderTop: `1px solid ${palette.inkTextTint18}`,
          borderLeft: `1px solid ${palette.inkTextTint18}`,
        }}
      >
        {services.map((service, index) => (
          <Box
            key={service.title}
            sx={{
              position: "relative",
              minHeight: { xs: 280, md: 360 },
              p: { xs: 3, md: 4 },
              borderRight: `1px solid ${palette.inkTextTint18}`,
              borderBottom: `1px solid ${palette.inkTextTint18}`,
              overflow: "hidden",
              bgcolor: palette.inkTint88,
              backgroundImage: `linear-gradient(145deg, ${palette.inkTextTint12}, ${palette.transparent} 38%)`,
              backdropFilter: "blur(14px) saturate(130%)",
              WebkitBackdropFilter: "blur(14px) saturate(130%)",
              boxShadow: `inset 0 1px 0 ${palette.inkTextTint18}`,
              transition: "background 280ms ease, transform 280ms ease, box-shadow 280ms ease",
              "&:hover": {
                bgcolor: palette.inkRaised,
                transform: "translateY(-5px)",
                boxShadow: `inset 0 3px 0 ${palette.blue}, 0 20px 60px ${palette.blueTint08}`,
              },
              "&:focus-within": {
                bgcolor: palette.inkRaised,
                boxShadow: `inset 0 3px 0 ${palette.blue}`,
              },
            }}
          >
            <Stack direction="row" alignItems="flex-start" justifyContent="space-between" mb={5}>
              <Typography sx={{ color: palette.blue, fontSize: 11, fontWeight: 800, letterSpacing: "0.16em" }}>
                0{index + 1}
              </Typography>
              <ArrowOutwardIcon sx={{ color: palette.inkMuted, fontSize: 20 }} />
            </Stack>
            <Typography component="h3" sx={{ m: 0, mb: 2, maxWidth: "12ch", fontSize: { xs: "1.7rem", md: "2.2rem" }, lineHeight: 1, letterSpacing: "-0.04em" }}>
              {service.title}
            </Typography>
            <Typography sx={{ maxWidth: 420, color: palette.inkMuted, lineHeight: 1.65, fontSize: "0.95rem" }}>
              {service.description}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
