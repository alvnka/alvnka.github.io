import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { palette } from "../theme/theme";

export default function ScrollCompanion() {
  const [progress, setProgress] = useState(0);
  const [hiddenForProjects, setHiddenForProjects] = useState(false);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / scrollable)));
      const projects = document.querySelector("#projects");
      if (projects) {
        const rect = projects.getBoundingClientRect();
        setHiddenForProjects(rect.top < window.innerHeight * 0.55 && rect.bottom > window.innerHeight * 0.45);
      }
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <Box
      aria-hidden
      sx={{
        position: "fixed",
        left: { xs: 8, md: 10 },
        top: "50%",
        zIndex: 39,
        width: { xs: 14, md: 52 },
        height: 112,
        transform: "translateY(-50%)",
        pointerEvents: "none",
        display: { xs: "none", md: "block" },
        opacity: progress > 0.02 && !hiddenForProjects ? 1 : 0,
        transition: "opacity 180ms ease",
      }}
    >
      <Box
        data-scroll-indicator
        sx={{
          position: "absolute",
          left: 5,
          top: 8,
          bottom: 8,
          width: 0.25,
          bgcolor: palette.inkTextTint12,
          boxShadow: `0 0 8px ${palette.inkTextTint12}`,
        }}
      />
      <Box
        sx={{
          position: "absolute",
          left: 5,
          top: 8,
          width: 0.25,
          height: `${progress * 96}px`,
          bgcolor: palette.blue,
          boxShadow: `0 0 8px ${palette.blueTint28}`,
          transition: "height 80ms linear",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          left: 2,
          top: `calc(${progress * 96}px + 0px)`,
          width: 1.5,
          height: 1.5,
          borderRadius: "50%",
          bgcolor: palette.blue,
          border: `0.5px solid ${palette.inkText}`,
          boxShadow: `0 0 0 4px ${palette.blueTint16}, 0 0 20px ${palette.blueTint28}`,
          transition: "top 80ms linear",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            bgcolor: palette.blue,
          }}
        />
      </Box>
      <Typography
        sx={{
          position: "absolute",
          left: 12,
          top: `calc(${progress * 96}px - 9px)`,
          minWidth: 34,
          height: 18,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          whiteSpace: "nowrap",
          color: palette.blue,
          fontFamily: `"JetBrains Mono", monospace`,
          fontSize: 7,
          fontWeight: 700,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          backgroundImage: `linear-gradient(135deg, ${palette.inkTextTint18}, ${palette.inkTint72})`,
          bgcolor: palette.inkTint88,
          border: `1px solid ${palette.inkTextTint18}`,
          borderRadius: 999,
          backdropFilter: "blur(14px) saturate(160%)",
          WebkitBackdropFilter: "blur(14px) saturate(160%)",
          boxShadow: `inset 0 1px 0 ${palette.inkTextTint18}, inset 0 -1px 0 ${palette.inkTint72}, 0 8px 24px ${palette.inkTint72}`,
          transition: "top 80ms linear",
        }}
      >
        {String(Math.round(progress * 100)).padStart(2, "0")}
      </Typography>
    </Box>
  );
}
