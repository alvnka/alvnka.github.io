import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { palette } from "../theme/theme";

const STORAGE_KEY = "alvin-portfolio-boot-sequence-seen";

const matrixSymbols = [
  "01",
  "ALVN",
  "SYS",
  "R3ACT",
  "API",
  "1101",
  "BUILD",
  "AI",
  "NODE",
  "0100",
];

export default function BootSequence() {
  const [visible, setVisible] = useState(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEY) !== "true";
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!visible) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minimumDuration = reducedMotion ? 350 : 2200;
    const startedAt = performance.now();

    const finish = () => {
      const remaining = Math.max(0, minimumDuration - (performance.now() - startedAt));
      window.setTimeout(() => {
        try {
          window.localStorage.setItem(STORAGE_KEY, "true");
        } catch {
          // Boot persistence is optional when storage is unavailable.
        }
        setVisible(false);
      }, remaining);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
      return () => window.removeEventListener("load", finish);
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <Box
      role="status"
      aria-label="Loading portfolio"
      sx={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        overflow: "hidden",
        bgcolor: palette.ink,
        color: palette.blueBright,
        "@keyframes matrixDrop": {
          "0%": { transform: "translateY(-120%)", opacity: 0 },
          "12%": { opacity: 1 },
          "88%": { opacity: 0.8 },
          "100%": { transform: "translateY(110vh)", opacity: 0 },
        },
        "@keyframes bootScan": {
          "0%": { transform: "translateY(-20vh)" },
          "100%": { transform: "translateY(120vh)" },
        },
        "@keyframes bootPulse": {
          "0%, 100%": { opacity: 0.55 },
          "50%": { opacity: 1 },
        },
      }}
    >
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            `linear-gradient(${palette.blueTint08} 1px, ${palette.transparent} 1px), linear-gradient(90deg, ${palette.blueTint08} 1px, ${palette.transparent} 1px)`,
          backgroundSize: "48px 48px",
          maskImage: `linear-gradient(to bottom, ${palette.transparent}, ${palette.inkText} 18%, ${palette.inkText} 82%, ${palette.transparent})`,
        }}
      />

      {Array.from({ length: 16 }).map((_, index) => (
        <Typography
          aria-hidden
          component="span"
          key={index}
          sx={{
            position: "absolute",
            left: `${(index / 16) * 100}%`,
            top: 0,
            width: "6.25%",
            height: "220%",
            overflow: "hidden",
            textAlign: "center",
            fontFamily: `"JetBrains Mono", monospace`,
            fontSize: { xs: 10, md: 13 },
            lineHeight: 2,
            letterSpacing: "0.2em",
            color: palette.blueBright,
            textShadow: `0 0 12px ${palette.blueTint28}`,
            writingMode: "vertical-rl",
            whiteSpace: "pre",
            opacity: 0,
            animation: `matrixDrop ${3.4 + (index % 5) * 0.38}s linear ${index % 4 * 0.22}s infinite`,
          }}
        >
          {Array.from({ length: 24 }, (_, symbolIndex) =>
            `${matrixSymbols[(index + symbolIndex * 3) % matrixSymbols.length]}  `,
          ).join("")}
        </Typography>
      ))}

      <Box
        aria-hidden
        sx={{
          position: "absolute",
          insetInline: 0,
          top: 0,
          height: "18%",
          background: `linear-gradient(to bottom, ${palette.transparent}, ${palette.blueTint16}, ${palette.transparent})`,
          boxShadow: `0 0 24px ${palette.blueTint28}`,
          animation: "bootScan 2.2s linear infinite",
        }}
      />

      <Box
        sx={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: { xs: "calc(100% - 48px)", sm: 420 },
          transform: "translate(-50%, -50%)",
          px: { xs: 3, sm: 4 },
          py: 3,
          border: `1px solid ${palette.blueTint28}`,
          borderRadius: 1,
          bgcolor: palette.inkTint88,
          backgroundImage: `linear-gradient(135deg, ${palette.blueTint16}, ${palette.transparent} 55%)`,
          backdropFilter: "blur(18px) saturate(160%)",
          WebkitBackdropFilter: "blur(18px) saturate(160%)",
          boxShadow: `inset 0 1px 0 ${palette.inkTextTint18}, 0 24px 80px ${palette.inkTint72}`,
          textAlign: "center",
        }}
      >
        <Typography
          sx={{
            mb: 2,
            fontFamily: `"JetBrains Mono", monospace`,
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: "0.28em",
            color: palette.blueBright,
            textTransform: "uppercase",
            animation: "bootPulse 1.1s ease-in-out infinite",
          }}
        >
          INITIALIZING PORTFOLIO
        </Typography>
        <Box
          sx={{
            position: "relative",
            height: 2,
            overflow: "hidden",
            bgcolor: palette.inkBorder,
          }}
        >
          <Box
            sx={{
              position: "absolute",
              insetBlock: 0,
              width: "38%",
              background: `linear-gradient(90deg, ${palette.transparent}, ${palette.blueBright}, ${palette.transparent})`,
              animation: "bootProgress 1.4s ease-in-out infinite",
              "@keyframes bootProgress": {
                "0%": { left: "-38%" },
                "100%": { left: "100%" },
              },
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}
