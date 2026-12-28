import { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import IconButton from "@mui/material/IconButton";
import { projects } from "../data/content";
import { palette } from "../theme/theme";
import TechChip from "./TechChip";
import nauliImage from "../assets/projects/nauli-screenshot.jpg";
import returnTripImage from "../assets/projects/project-returntrip.jpg";
import xaidiImage from "../assets/projects/Xaidi.webp";
import izolaImage from "../assets/projects/project-izola.jpg";

const projectImages: Record<string, string> = {
  Nauli: nauliImage,
  ReturnTrip: returnTripImage,
  Xaidi: xaidiImage,
  iZola: izolaImage,
};

export default function Projects() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const next = travel <= 0 ? 0 : Math.min(1, Math.max(0, -rect.top / travel));
      setProgress(next);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const scrollRail = (direction: "previous" | "next") => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({
      left: direction === "next" ? rail.clientWidth * 0.78 : -rail.clientWidth * 0.78,
      behavior: "smooth",
    });
  };

  return (
    <Box
      ref={sectionRef}
      id="projects"
      component="section"
      sx={{
        position: "relative",
        bgcolor: palette.ink,
        color: palette.inkText,
        overflow: "hidden",
        py: { xs: 7, md: 10 },
        borderTop: `1px solid ${palette.inkTextTint12}`,
      }}
    >
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          left: "-8%",
          top: `calc(${progress * 78}% + 40px)`,
          width: "116%",
          height: 70,
          background: `linear-gradient(90deg, ${palette.transparent}, ${palette.blueTint28} 44%, ${palette.blueBright} 50%, ${palette.blueTint28} 56%, ${palette.transparent})`,
          filter: "blur(18px)",
          opacity: 0.75,
          transform: "rotate(-2deg)",
          transition: "top 120ms linear",
          pointerEvents: "none",
        }}
      />

      <Box sx={{ px: { xs: 3, sm: 5, md: 7, lg: 10 }, mb: { xs: 5, md: 7 } }}>
        <Stack direction="row" alignItems="flex-end" justifyContent="space-between" spacing={3}>
          <Box>
            <Typography
              component="p"
              sx={{
                m: 0,
                mb: 1.5,
                fontFamily: `"Rubik Glitch", "Inter", "Helvetica Neue", Arial, sans-serif`,
                color: palette.blue,
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
              }}
            >
              03 // Projects
            </Typography>
            <Typography
              component="h2"
              sx={{
                m: 0,
                maxWidth: "10ch",
                fontSize: { xs: "3rem", sm: "4.5rem", md: "6.5rem" },
                lineHeight: 0.88,
                letterSpacing: "-0.07em",
                textTransform: "uppercase",
              }}
            >
              Selected works.
            </Typography>
          </Box>

          <Stack direction="row" alignItems="center" spacing={2}>
            <Typography
              sx={{
                display: { xs: "none", sm: "block" },
                color: palette.inkMuted,
                fontFamily: `"JetBrains Mono", monospace`,
                fontSize: 10,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              Swipe sideways
            </Typography>
            <Stack direction="row" spacing={1}>
            <IconButton
              aria-label="Previous project"
              onClick={() => scrollRail("previous")}
              sx={{
                border: `1px solid ${palette.inkTextTint18}`,
                color: palette.inkText,
                transform: "rotate(180deg)",
                "&:hover": { bgcolor: palette.inkRaised, borderColor: palette.blue },
              }}
            >
              <ArrowForwardIcon />
            </IconButton>
            <IconButton
              aria-label="Next project"
              onClick={() => scrollRail("next")}
              sx={{
                bgcolor: palette.blue,
                color: palette.ink,
                "&:hover": { bgcolor: palette.blueBright },
              }}
            >
              <ArrowForwardIcon />
            </IconButton>
          </Stack>
        </Stack>
        </Stack>
      </Box>

      <Box
        ref={railRef}
        sx={{
          display: "flex",
          gap: { xs: 2, md: 3 },
          overflowX: "auto",
          overflowY: "hidden",
          pl: { xs: 3, sm: 5, md: 7, lg: 10 },
          pr: { xs: 3, sm: 5, md: 7, lg: 10 },
          py: { xs: 1.5, md: 2.5 },
          scrollSnapType: "x mandatory",
          scrollbarWidth: "thin",
          scrollbarColor: `${palette.blue} ${palette.inkRaised}`,
          "&::-webkit-scrollbar": { height: 6 },
          "&::-webkit-scrollbar-track": { bgcolor: palette.inkRaised },
          "&::-webkit-scrollbar-thumb": { bgcolor: palette.blue, borderRadius: 999 },
        }}
      >
        {projects.map((project) => (
          <Box
            key={project.title}
            sx={{
              position: "relative",
              flex: { xs: "0 0 calc(92vw - 24px)", sm: "0 0 78vw", md: "0 0 68vw", lg: "0 0 60vw" },
              height: { xs: 440, sm: 470, md: 500 },
              scrollSnapAlign: "start",
              border: `1px solid ${palette.inkTextTint18}`,
              bgcolor: palette.inkSoft,
              overflow: "visible",
              backgroundImage: `linear-gradient(145deg, ${palette.inkTextTint12}, ${palette.transparent} 34%)`,
              backdropFilter: "blur(12px) saturate(125%)",
              WebkitBackdropFilter: "blur(12px) saturate(125%)",
              boxShadow: `inset 0 1px 0 ${palette.inkTextTint18}`,
              transition: "border-color 260ms ease, transform 260ms ease, box-shadow 260ms ease",
              "&:hover": {
                borderColor: palette.blue,
                transform: "translateY(-3px)",
                boxShadow: `0 24px 80px ${palette.blueTint16}`,
                animation: "cardPulse 1.8s ease-in-out infinite",
              },
              "@keyframes cardPulse": {
                "0%, 100%": { boxShadow: `0 24px 80px ${palette.blueTint16}` },
                "50%": { boxShadow: `0 24px 110px ${palette.blueTint28}` },
              },
            }}
          >
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                border: `1px solid ${palette.inkTextTint12}`,
                background:
                  `linear-gradient(135deg, ${palette.inkTint72} 0%, ${palette.blueTint28} 120%), url(${projectImages[project.title]})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                overflow: "hidden",
              }}
            >
              <Typography
                sx={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  p: 2,
                  fontSize: 10,
                  fontWeight: 800,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: palette.inkMuted,
                }}
              >
                {project.number} / {project.category.split(" · ")[0]}
              </Typography>
            </Box>

            <Box
              sx={{
                position: "absolute",
                left: { xs: 12, md: 18 },
                right: { xs: 12, md: 18 },
                bottom: { xs: 12, md: 18 },
                zIndex: 2,
                p: { xs: 2.5, md: 3 },
                border: `1px solid ${palette.inkTextTint18}`,
                borderRadius: 2,
                bgcolor: palette.inkTint88,
                backgroundImage: `linear-gradient(145deg, ${palette.inkTextTint12}, ${palette.transparent} 45%)`,
                backdropFilter: "blur(18px) saturate(150%)",
                WebkitBackdropFilter: "blur(18px) saturate(150%)",
                boxShadow: `inset 0 1px 0 ${palette.inkTextTint18}, 0 18px 50px ${palette.inkTint72}`,
              }}
            >
              <Typography
                component="h3"
                sx={{
                  m: 0,
                  mb: 1.5,
                  fontSize: { xs: "2.2rem", md: "3.4rem" },
                  lineHeight: 0.95,
                  letterSpacing: "-0.06em",
                }}
              >
                {project.title}
              </Typography>
              <Typography
                sx={{
                  maxWidth: 620,
                  mb: 3,
                  color: palette.inkMuted,
                  lineHeight: 1.65,
                  fontSize: { xs: "0.95rem", md: "1.05rem" },
                }}
              >
                {project.description}
              </Typography>
              <Stack direction="row" spacing={0.75} useFlexGap flexWrap="wrap">
                {project.tags.slice(0, 6).map((tag) => (
                  <TechChip key={tag} label={tag} />
                ))}
              </Stack>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
