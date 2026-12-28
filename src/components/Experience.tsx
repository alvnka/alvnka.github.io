import { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import { keyframes } from "@mui/system";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Paper from "@mui/material/Paper";
import Chip from "@mui/material/Chip";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import { experience } from "../data/content";
import { palette } from "../theme/theme";
import TechChip from "./TechChip";

const currentRolePulse = keyframes`
  0%, 100% {
    transform: scale(1);
    box-shadow: 0 0 0 0 ${palette.availabilityGreenBright};
  }
  50% {
    transform: scale(1.12);
    box-shadow: 0 0 0 7px ${palette.availabilityGreenTint};
  }
`;

export default function Experience() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const lastScrollY = useRef(0);
  const [travelProgress, setTravelProgress] = useState(0);
  const [scrollDirection, setScrollDirection] = useState<"down" | "up">("down");

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    const updateTravel = () => {
      const nextY = window.scrollY;
      setScrollDirection(nextY >= lastScrollY.current ? "down" : "up");
      lastScrollY.current = nextY;

      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const next = travel <= 0 ? 0 : Math.min(1, Math.max(0, -rect.top / travel));
      setTravelProgress(next);
    };

    updateTravel();
    window.addEventListener("scroll", updateTravel, { passive: true });
    window.addEventListener("resize", updateTravel);
    return () => {
      window.removeEventListener("scroll", updateTravel);
      window.removeEventListener("resize", updateTravel);
    };
  }, []);

  return (
    <Box
      ref={sectionRef}
      id="experience"
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        px: { xs: 3, sm: 5, md: 7, lg: 10 },
        bgcolor: palette.ink,
        color: palette.inkText,
        borderTop: `1px solid ${palette.inkTextTint12}`,
      }}
    >
      <Container maxWidth={false} disableGutters>
        <Typography variant="overline" sx={{ color: palette.blue, fontWeight: 800, letterSpacing: "0.18em" }}>
          04 // Experience
        </Typography>
        <Typography variant="h2" sx={{ fontSize: { xs: "3rem", md: "6rem" }, lineHeight: 0.92, mb: 2, color: palette.inkText }}>
          Experience behind the work.
        </Typography>
        <Typography variant="body1" sx={{ color: palette.inkMuted, maxWidth: 620, mb: 6 }}>
          A track record of taking responsibility across product engineering,
          established codebases and applied AI research.
        </Typography>

        <Stack spacing={4} sx={{ position: "relative" }}>
          <Box
            aria-hidden
            sx={{
              position: "absolute",
              left: { xs: "auto", md: 190 },
              top: `calc(${travelProgress * 100}% - 9px)`,
              width: 18,
              height: 18,
              borderRadius: "50%",
              bgcolor: palette.inkText,
              border: `2px solid ${palette.blueBright}`,
              boxShadow: `0 0 0 5px ${palette.blueTint16}, 0 0 32px ${palette.blueBright}`,
              zIndex: 3,
              transition: "top 120ms linear",
              display: { xs: "none", md: "block" },
            }}
          >
          </Box>
          <Box
            sx={{
              position: "absolute",
              left: { xs: 10, md: 196 },
              top: 12,
              bottom: 12,
              width: 2,
              bgcolor: palette.inkTextTint18,
              display: { xs: "none", sm: "block" },
            }}
          />

          {experience.map((job, idx) => (
            <Box
              key={job.role}
              sx={{
                position: "relative",
                pl: { xs: 4, md: 0 },
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "164px 64px 1fr" },
                alignItems: "start",
                columnGap: { md: 0 },
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  left: { xs: 4, md: 190 },
                  top: 8,
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  bgcolor: idx === 0 ? palette.availabilityGreenBright : "primary.main",
                  border: "3px solid",
                  borderColor: palette.ink,
                  boxShadow: 1,
                  animation: idx === 0
                    ? `${currentRolePulse} 1.8s ease-in-out infinite`
                    : "none",
                  display: { xs: "none", sm: "block" },
                  zIndex: 1,
                }}
              />
              <Box sx={{ pt: 0.25, pr: { md: 2 }, mb: { xs: 2, md: 0 } }}>
                <Chip
                  label={job.period}
                  size="small"
                  sx={{
                    bgcolor: palette.blueTint08,
                    color: palette.blue,
                    fontWeight: 700,
                  }}
                />
                <Typography variant="caption" sx={{ color: palette.inkMuted, display: "block", mt: 1 }}>
                  {idx === 0 ? "Current role" : "Previous role"}
                </Typography>
              </Box>

              <Box sx={{ display: { xs: "none", md: "block" } }} />

              <Box>
                <Paper variant="outlined" sx={{ p: 3, borderRadius: 0, bgcolor: palette.inkSoft, borderColor: palette.inkTextTint18 }}>
                  <Typography variant="h5" sx={{ color: palette.inkText, fontWeight: 800, mb: 0.5 }}>
                    {job.role}
                  </Typography>
                  <Typography variant="subtitle1" sx={{ color: palette.blue, fontWeight: 700, mb: 2 }}>
                    {job.company}
                  </Typography>
                  <Typography variant="body2" sx={{ color: palette.inkMuted, fontStyle: "italic", mb: 1.5 }}>
                    {job.summary}
                  </Typography>
                  <List dense disablePadding>
                    {job.bullets.map((bullet) => (
                      <ListItem key={bullet} disableGutters sx={{ alignItems: "flex-start", py: 0.4 }}>
                        <ListItemIcon sx={{ minWidth: 24, mt: 0.7 }}>
                          <FiberManualRecordIcon sx={{ fontSize: 7, color: palette.blue }} />
                        </ListItemIcon>
                        <ListItemText
                          primary={bullet}
                          primaryTypographyProps={{ variant: "body2", sx: { color: palette.inkMuted } }}
                        />
                      </ListItem>
                    ))}
                  </List>
                  <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" mt={2}>
                    {job.tags.map((tag) => (
                      <TechChip key={tag} label={tag} />
                    ))}
                  </Stack>
                </Paper>
              </Box>
            </Box>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
