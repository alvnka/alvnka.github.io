import {
  useRef,
  useState,
  type TouchEvent as ReactTouchEvent,
} from "react";
import { keyframes } from "@mui/system";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import NorthEastIcon from "@mui/icons-material/NorthEast";
import { profile } from "../data/content";
import { palette } from "../theme/theme";

const reveal = keyframes`
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
`;

const marquee = keyframes`
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
`;

const HERO_BG_URL = `${import.meta.env.BASE_URL}Alvin_Portrait.jpeg`;

export default function Hero() {
  const [pullOffset, setPullOffset] = useState(0);
  const pullStartY = useRef<number | null>(null);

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
        minHeight: { xs: "100svh", md: "100vh" },
        display: "flex",
        flexDirection: "column",
        pt: { xs: "72px", md: "88px" },
        overflow: "hidden",
        bgcolor: "background.default",
        touchAction: "pan-y",
      }}
    >
      <Box
        sx={{
          position: "relative",
          zIndex: 2,
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "minmax(0, 7fr) minmax(300px, 5fr)" },
          flex: 1,
          transform: `translateY(${pullOffset}px)`,
          transition: pullOffset === 0
            ? "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "none",
          willChange: "transform",
        }}
      >
        <Box
          sx={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            px: { xs: 3, sm: 5, md: 7, lg: 10 },
            py: { xs: 5, md: 7 },
            borderRight: { xs: "none", md: `1px solid ${palette.outline}` },
          }}
        >
          <Box>
            <Typography
              sx={{
                mb: { xs: 4, md: 5 },
                color: palette.navySoft,
                fontFamily: `"JetBrains Mono", monospace`,
                fontSize: 11,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
              }}
            >
              Software Engineer — Nairobi, Kenya
            </Typography>
          </Box>
          <Box sx={{ overflow: "hidden" }}>
            <Typography
              component="h1"
              sx={{
                m: 0,
                fontFamily: `"Rubik Glitch", "Inter", "Helvetica Neue", Arial, sans-serif`,
                fontSize: { xs: "clamp(3.2rem, 13vw, 5.2rem)", md: "clamp(5rem, 6.8vw, 8rem)" },
                lineHeight: 0.88,
                letterSpacing: "-0.01em",
                fontWeight: 400,
                textTransform: "uppercase",
                maxWidth: "8ch",
              }}
            >
              <Box component="span" sx={{ display: "block", overflow: "hidden", letterSpacing: "0.015em" }}>
                <Box component="span" sx={{ display: "block", animation: `${reveal} 900ms cubic-bezier(.16,1,.3,1) both` }}>
                  Ideas into
                </Box>
              </Box>
              <Box component="span" sx={{ display: "block", overflow: "hidden", pl: { xs: 0, md: 0 }, letterSpacing: "0.015em" }}>
                <Box component="span" sx={{ display: "block", animation: `${reveal} 900ms 120ms cubic-bezier(.16,1,.3,1) both` }}>
                  <Box
                    component="span"
                    sx={{
                      color: palette.transparent,
                      WebkitTextStroke: `2px ${palette.navy}`,
                      whiteSpace: "nowrap",
                    }}
                  >
                    Software
                  </Box>
                </Box>
              </Box>
            </Typography>
          </Box>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            alignItems={{ xs: "flex-start", sm: "flex-end" }}
            justifyContent="space-between"
            spacing={4}
            mt={{ xs: 8, md: 10 }}
          >
            <Typography
              sx={{
                maxWidth: 470,
                fontSize: { xs: "1.05rem", md: "1.16rem" },
                lineHeight: 1.55,
                color: palette.navySoft,
              }}
            >
              {profile.heroSubtitle}
            </Typography>

            <Stack direction="row" spacing={1.5} flexShrink={0}>
              <Button
                variant="contained"
                href="#projects"
                endIcon={<ArrowDownwardIcon />}
                sx={{
                  bgcolor: palette.ink,
                  color: palette.inkText,
                  border: `1px solid ${palette.inkTextTint18}`,
                  boxShadow: `inset 0 1px 0 ${palette.inkTextTint18}, 0 10px 30px ${palette.navyTint22}`,
                  backdropFilter: "blur(12px)",
                  "&:hover": { bgcolor: palette.blue, transform: "translateY(-2px)" },
                  transition: "all 180ms ease",
                }}
              >
                Selected work
              </Button>
              <Button
                variant="outlined"
                href="#contact"
                endIcon={<NorthEastIcon />}
                sx={{
                  borderColor: palette.navyTint32,
                  color: "text.primary",
                  backgroundImage: `linear-gradient(145deg, ${palette.surfaceTint72}, ${palette.creamTint08})`,
                  backdropFilter: "blur(12px)",
                  boxShadow: `inset 0 1px 0 ${palette.surfaceTint72}`,
                  "&:hover": { borderColor: palette.blue, color: palette.blue, transform: "translateY(-2px)" },
                  transition: "all 180ms ease",
                }}
              >
                Let's talk
              </Button>
            </Stack>
          </Stack>
        </Box>

        <Box
          aria-label="Portrait of Alvin Ndungu"
          sx={{
            position: "relative",
            minHeight: { xs: "48svh", sm: "52svh", md: "auto" },
            aspectRatio: { xs: "4 / 5", md: "auto" },
            overflow: "hidden",
          }}
        >
          <Box
            component="img"
            src={HERO_BG_URL}
            alt="Alvin Ndungu"
            sx={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: { xs: "50% 18%", sm: "50% 16%", md: "50% 20%" },
              filter: "saturate(0.92) contrast(1.04)",
            }}
          />
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              borderTop: { xs: `1px solid ${palette.outline}`, md: "none" },
              backgroundImage:
                `linear-gradient(${palette.navyTint22} 1px, ${palette.transparent} 1px), linear-gradient(90deg, ${palette.navyTint22} 1px, ${palette.transparent} 1px)`,
              backgroundSize: "16.666% 100%, 100% 16.666%",
              opacity: 0.12,
            }}
          />
          <Typography
            component="span"
            sx={{
              position: "absolute",
              right: 24,
              bottom: 22,
              px: 1.5,
              py: 0.75,
              bgcolor: palette.ink,
              color: palette.inkText,
              fontSize: 10,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            Nairobi / Kenya
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          position: "relative",
          zIndex: 3,
          height: { xs: 48, md: 58 },
          overflow: "hidden",
          borderTop: `1px solid ${palette.ink}`,
          borderBottom: `1px solid ${palette.ink}`,
          bgcolor: palette.blue,
          color: palette.ink,
          display: "flex",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            display: "flex",
            width: "max-content",
            animation: `${marquee} 18s linear infinite`,
          }}
        >
          {[0, 1].map((copy) => (
            <Typography
              key={copy}
              component="span"
              sx={{
                whiteSpace: "nowrap",
                pr: 5,
                fontSize: { xs: 15, md: 18 },
                fontWeight: 850,
                letterSpacing: "-0.02em",
                textTransform: "uppercase",
              }}
            >
              Full-stack systems — Mobile applications — AI integration — Product engineering — 
            </Typography>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
