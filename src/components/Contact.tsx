import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import EmailIcon from "@mui/icons-material/Email";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import { profile } from "../data/content";
import { palette } from "../theme/theme";

const contactCards = [
  { icon: <EmailIcon color="primary" />, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: <LinkedInIcon color="primary" />, label: "LinkedIn", value: "alvinndunguk", href: profile.linkedin },
  { icon: <GitHubIcon color="primary" />, label: "GitHub", value: "alvnka", href: profile.github },
];

export default function Contact() {
  return (
    <Box
      id="contact"
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        px: { xs: 3, sm: 5, md: 7, lg: 10 },
        bgcolor: palette.ink,
        color: palette.inkText,
        borderTop: `1px solid ${palette.inkTextTint12}`,
      }}
    >
      <Container maxWidth="md">
        <Stack alignItems="flex-start" textAlign="left" spacing={2} mb={6}>
          <Typography sx={{ color: palette.blue, fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", textTransform: "uppercase" }}>
            06 // Contact
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: "3.2rem", md: "6.5rem" }, lineHeight: 0.88, color: palette.inkText, maxWidth: "10ch" }}>
            Build something meaningful.
          </Typography>
          <Typography variant="body1" sx={{ color: palette.inkMuted, maxWidth: 560 }}>
            Have a business that needs a digital presence, an existing system that needs
            improvement or an idea to turn into a working product? I am open to technical
            partnerships, development engagements and software engineering opportunities.
          </Typography>
        </Stack>

        <Grid container spacing={2}>
          {contactCards.map((card) => (
            <Grid key={card.label} item xs={12} sm={4}>
              <Paper
                component="a"
                href={card.href}
                target={card.label !== "Email" ? "_blank" : undefined}
                rel="noopener noreferrer"
                variant="outlined"
                sx={{
                  p: 2.5,
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  borderRadius: 18,
                  backgroundImage: `linear-gradient(145deg, ${palette.inkTextTint12}, ${palette.transparent} 42%)`,
                  backdropFilter: "blur(14px) saturate(130%)",
                  WebkitBackdropFilter: "blur(14px) saturate(130%)",
                  boxShadow: `inset 0 1px 0 ${palette.inkTextTint18}`,
                  textDecoration: "none",
                  color: palette.inkText,
                  bgcolor: palette.inkSoft,
                  borderColor: palette.inkTextTint18,
                  transition: "box-shadow 0.2s, border-color 0.2s",
                  "&:hover": { boxShadow: 4, borderColor: "primary.main" },
                }}
              >
                {card.icon}
                <Box>
                  <Typography variant="caption" sx={{ color: palette.inkMuted }}>
                    {card.label}
                  </Typography>
                  <Typography variant="subtitle2" fontWeight={700}>
                    {card.value}
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
