import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import { profile } from "../data/content";
import { palette } from "../theme/theme";

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: palette.ink, color: palette.inkText, borderTop: `1px solid ${palette.inkTextTint12}`, py: 4, px: { xs: 1, md: 2 } }}>
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          spacing={2}
        >
          <Box>
            <Typography variant="subtitle1" fontWeight={850} sx={{ fontFamily: `"Inter", "Helvetica Neue", Arial, sans-serif`, letterSpacing: "-0.03em", textTransform: "uppercase" }}>
              {profile.name}
            </Typography>
            <Typography variant="body2" sx={{ color: palette.inkMuted }}>
              © {new Date().getFullYear()} {profile.name}. Built with technical rigor.
            </Typography>
          </Box>
          <Stack direction="row" spacing={3}>
            <Typography
              component="a"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              variant="body2"
              sx={{ textDecoration: "none", color: palette.inkMuted, "&:hover": { color: palette.blue } }}
            >
              LinkedIn
            </Typography>
            <Typography
              component="a"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              variant="body2"
              sx={{ textDecoration: "none", color: palette.inkMuted, "&:hover": { color: palette.blue } }}
            >
              GitHub
            </Typography>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
