import {
  useEffect,
  useRef,
  useState,
  type TouchEvent as ReactTouchEvent,
} from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import NorthEastIcon from "@mui/icons-material/NorthEast";
import { profile } from "../data/content";
import { palette } from "../theme/theme";

/**
 * Hero section.
 *
 * Background image provision: drop a file at `/public/hero-bg.jpg`
 * (or change HERO_BG_URL below to any image path / URL) and it will
 * render behind the hero content, fading out smoothly as the user
 * scrolls down the page.
 */
const HERO_BG_URL = `${import.meta.env.BASE_URL}hero.png`;

export default function Hero() {
  const [opacity, setOpacity] = useState(1);
  const [pullOffset, setPullOffset] = useState(0);
  const pullStartY = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const fadeDistance = window.innerHeight * 0.9;
      const next = Math.max(0, 1 - window.scrollY / fadeDistance);
      setOpacity(next);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Box
      id="home"
      component="section"
      onTouchStart={(event) => {
        if (window.scrollY <= 0) {
          pullStartY.current = event.touches[0]?.clientY ?? null;
        }
      }}
      onTouchMove={(event: ReactTouchEvent<HTMLDivElement>) => {
        if (pullStartY.current === null || window.scrollY > 0) {
          return;
        }

        const currentY = event.touches[0]?.clientY;
        if (currentY === undefined) {
          return;
        }

        const distance = currentY - pullStartY.current;
        if (distance <= 0) {
          setPullOffset(0);
          return;
        }

        event.preventDefault();
        const resistance = distance * 0.52;
        setPullOffset(Math.min(180, resistance));
      }}
      onTouchEnd={() => {
        pullStartY.current = null;
        setPullOffset(0);
      }}
      onTouchCancel={() => {
        pullStartY.current = null;
        setPullOffset(0);
      }}
      sx={{
        position: "relative",
        minHeight: { xs: "100vh", md: "110vh" },
        display: "flex",
        alignItems: "center",
        pt: { xs: 16, md: 0 },
        pb: { xs: 10, md: 0 },
        overflow: "hidden",
        bgcolor: "background.default",
        touchAction: "pan-y",
      }}
    >
      {/* Background image layer — fades out on scroll */}
      <Box
        aria-hidden
        sx={{
          position: "fixed",
          inset: 0,
          backgroundImage: `linear-gradient(180deg, ${palette.backgroundTint55} 0%, ${palette.backgroundTint85} 100%), url(${HERO_BG_URL})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity,
          transition: "opacity 0.1s linear",
          zIndex: 0,
        }}
      />

      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 1,
          transform: `translateY(${pullOffset}px)`,
          transition: pullOffset === 0
            ? "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "none",
          willChange: "transform",
        }}
      >
        <Stack spacing={3} maxWidth={760}>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "2.5rem", sm: "3.2rem", md: "4rem" },
              lineHeight: 1.1,
              color: "text.primary",
            }}
          >
            {profile.heroTitlePrimary}
            <Box component="span" sx={{ color: "primary.main" }}>
              {" "}{profile.heroTitleSecondary}
            </Box>
          </Typography>

          <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400, maxWidth: 660 }}>
            {profile.heroSubtitle}
          </Typography>

          <Typography
            variant="subtitle2"
            fontWeight={800}
            sx={{
              fontFamily: `"Playfair Display", Georgia, serif`,
              color: "text.primary",
            }}
          >
            {profile.tagline}
          </Typography>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} pt={1}>
            <Button
              variant="contained"
              color="primary"
              size="large"
              endIcon={<ArrowDownwardIcon />}
              href="#projects"
              sx={{ fontFamily: `"Playfair Display", Georgia, serif`, fontWeight: 800 }}
            >
              Explore my work
            </Button>
            <Button
              variant="outlined"
              color="secondary"
              size="large"
              endIcon={<NorthEastIcon />}
              href="#contact"
              sx={{ fontFamily: `"Playfair Display", Georgia, serif`, fontWeight: 800 }}
            >
              Let's talk
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
