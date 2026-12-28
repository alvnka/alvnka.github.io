import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { keyframes } from "@mui/system";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import IconButton from "@mui/material/IconButton";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import { techStack } from "../data/content";
import TechChip from "./TechChip";
import { palette } from "../theme/theme";

const expertiseReveal = keyframes`
  from { opacity: 0.25; transform: translateX(24px); }
  to { opacity: 1; transform: translateX(0); }
`;

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [isMouseHovered, setIsMouseHovered] = useState(false);
  const [isTouchHeld, setIsTouchHeld] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const isPausedRef = useRef(false);

  const expertiseCategories = [
    {
      title: "Frontend & Mobile",
      items: ["React", "React Native", "TypeScript", "JavaScript"],
    },
    {
      title: "Backend Engineering",
      items: ["Python", "Django", "Node.js", "REST APIs", "Rust"],
    },
    {
      title: "Cloud & Infrastructure",
      items: ["AWS", "Google Cloud", "Linux", "Nginx", "Production Deployments"],
    },
    {
      title: "Databases & Storage",
      items: [
        ...techStack.databases,
        ...techStack.storage,
        "Firestore",
        "Realtime Database",
      ],
    },
    {
      title: "AI & Automation",
      items: techStack.ai,
    },
    {
      title: "Payments & Integrations",
      items: techStack.payments,
    },
  ];

  const moveCategory = (direction: "previous" | "next") => {
    setActiveCategory((current) => {
      if (direction === "next") {
        return (current + 1) % expertiseCategories.length;
      }
      return (current - 1 + expertiseCategories.length) % expertiseCategories.length;
    });
  };

  const isCarouselPaused = isMouseHovered || isTouchHeld;

  useEffect(() => {
    isPausedRef.current = isCarouselPaused;
  }, [isCarouselPaused]);

  useEffect(() => {
    if (isCarouselPaused) {
      return;
    }

    const autoAdvanceTimer = window.setInterval(() => {
      if (isPausedRef.current) {
        return;
      }
      setActiveCategory((current) => (current + 1) % expertiseCategories.length);
    }, 8000);

    return () => window.clearInterval(autoAdvanceTimer);
  }, [isCarouselPaused, expertiseCategories.length]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStartX.current = event.clientX;
    setIsTouchHeld(true);
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) {
      setIsTouchHeld(false);
      return;
    }

    const dragDistance = event.clientX - dragStartX.current;
    dragStartX.current = null;
    setIsTouchHeld(false);

    if (Math.abs(dragDistance) < 48) {
      return;
    }

    moveCategory(dragDistance < 0 ? "next" : "previous");
  };

  const activeExpertise = expertiseCategories[activeCategory];

  return (
    <Box
      id="skills"
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        px: { xs: 3, sm: 5, md: 7, lg: 10 },
        bgcolor: palette.ink,
        color: palette.inkText,
        borderTop: `1px solid ${palette.inkTextTint12}`,
      }}
    >
      <Container maxWidth="lg">
        {/* Detailed tech stack */}
        <Stack spacing={1} alignItems="flex-start" textAlign="left" mb={4}>
          <Typography sx={{ color: palette.blue, fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", textTransform: "uppercase" }}>
            05 // Capabilities
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: "3rem", md: "5.5rem" }, color: palette.inkText, lineHeight: 0.92 }}>
            Tools and disciplines.
          </Typography>
          <Typography variant="body1" sx={{ color: palette.inkMuted }}>
            A practical overview of the technologies and disciplines I use to build,
            integrate and maintain software.
          </Typography>
        </Stack>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "260px 1fr" },
            minHeight: { xs: "auto", md: 380 },
            border: `1px solid ${palette.inkTextTint18}`,
            bgcolor: palette.inkSoft,
          }}
        >
          <Stack
            sx={{
              borderRight: { xs: "none", md: `1px solid ${palette.inkTextTint18}` },
              borderBottom: { xs: `1px solid ${palette.inkTextTint18}`, md: "none" },
            }}
          >
            {expertiseCategories.map((category, index) => (
              <Box
                component="button"
                type="button"
                key={category.title}
                onClick={() => setActiveCategory(index)}
                sx={{
                  minHeight: { xs: 48, md: "calc(380px / 6)" },
                  px: 2.5,
                  textAlign: "left",
                  border: 0,
                  borderBottom: index === expertiseCategories.length - 1
                    ? "none"
                    : `1px solid ${palette.inkTextTint12}`,
                  bgcolor: index === activeCategory ? palette.blue : palette.inkSoft,
                  color: index === activeCategory ? palette.ink : palette.inkMuted,
                  cursor: "pointer",
                  fontFamily: `"JetBrains Mono", monospace`,
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  transition: "background 180ms ease, color 180ms ease",
                  "&:hover": {
                    bgcolor: index === activeCategory ? palette.blueBright : palette.inkRaised,
                    color: index === activeCategory ? palette.ink : palette.inkText,
                  },
                }}
              >
                {String(index + 1).padStart(2, "0")} / {category.title}
              </Box>
            ))}
          </Stack>

          <Box
            key={activeExpertise.title}
            sx={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: { xs: 300, md: 380 },
              p: { xs: 3, md: 5 },
              overflow: "hidden",
              animation: `${expertiseReveal} 320ms ease-out`,
            }}
          >
            <Box
              sx={{
                position: "absolute",
                right: -40,
                top: -80,
                width: 220,
                height: 220,
                borderRadius: "50%",
                border: `1px solid ${palette.blueTint28}`,
                boxShadow: `0 0 80px ${palette.blueTint08}`,
                pointerEvents: "none",
              }}
            />
            <Typography
              component="p"
              sx={{
                m: 0,
                color: palette.blue,
                fontFamily: `"JetBrains Mono", monospace`,
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              Discipline / {String(activeCategory + 1).padStart(2, "0")}
            </Typography>
            <Box>
              <Typography
                component="h3"
                sx={{
                  m: 0,
                  mb: 3,
                  fontFamily: `"Rubik Glitch", "Inter", "Helvetica Neue", Arial, sans-serif`,
                  color: palette.inkText,
                  fontSize: { xs: "2.2rem", md: "3.8rem" },
                  lineHeight: 0.95,
                  letterSpacing: "-0.06em",
                }}
              >
                {activeExpertise.title}
              </Typography>
              <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
                {activeExpertise.items.map((item) => (
                  <TechChip key={item} label={item} size="medium" />
                ))}
              </Stack>
            </Box>
          </Box>
        </Box>

      </Container>
    </Box>
  );
}
