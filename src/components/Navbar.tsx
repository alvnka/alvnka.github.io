import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import MenuIcon from "@mui/icons-material/Menu";
import useScrollTrigger from "@mui/material/useScrollTrigger";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import { navLinks, profile } from "../data/content";
import { palette } from "../theme/theme";

export default function Navbar() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [open, setOpen] = useState(false);
  const [darkSurface, setDarkSurface] = useState(false);
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 10 });

  useEffect(() => {
    const updateSurface = () => {
      const probeY = Math.min(window.innerHeight - 1, 44);
      const sections = Array.from(document.querySelectorAll("main section"));
      const activeSection = sections.find((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= probeY && rect.bottom >= probeY;
      });

      if (!activeSection) {
        setDarkSurface(false);
        return;
      }

      setDarkSurface(activeSection.id !== "home" && activeSection.id !== "about");
    };

    updateSurface();
    window.addEventListener("scroll", updateSurface, { passive: true });
    window.addEventListener("resize", updateSurface);
    return () => {
      window.removeEventListener("scroll", updateSurface);
      window.removeEventListener("resize", updateSurface);
    };
  }, []);
  // const resumeHref = `${import.meta.env.BASE_URL}Alvin_Ndungu_CV.pdf`;

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        height: { xs: 72, md: 88 },
        justifyContent: "center",
        bgcolor: scrolled
          ? (darkSurface ? palette.inkTint88 : palette.creamTint72)
          : palette.creamTint92,
        backgroundImage: darkSurface && scrolled
          ? `linear-gradient(135deg, ${palette.inkTextTint12}, ${palette.inkTint72})`
          : `linear-gradient(135deg, ${palette.surfaceTint72}, ${palette.creamTint08})`,
        backdropFilter: "blur(18px) saturate(145%)",
        WebkitBackdropFilter: "blur(18px) saturate(145%)",
        borderBottom: scrolled
          ? `1px solid ${darkSurface ? palette.inkTextTint12 : palette.navyTint22}`
          : `1px solid ${palette.transparent}`,
        boxShadow: scrolled
          ? `0 10px 30px ${darkSurface ? palette.inkTint72 : palette.navyTint22}, inset 0 1px 0 ${darkSurface ? palette.inkTextTint18 : palette.surfaceTint72}`
          : "none",
        transition: "all 0.25s ease",
        color: darkSurface && scrolled ? palette.inkText : palette.navy,
      }}
    >
      <Container maxWidth={false} sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
        <Toolbar disableGutters sx={{ justifyContent: "space-between", py: 1 }}>
          <Stack direction="row" alignItems="center" spacing={1.5} onClick={() => handleNav("#home")} sx={{ cursor: "pointer" }}>
            <Box
              component="img"
              src={`${import.meta.env.BASE_URL}favicon.png`}
              alt=""
              sx={{ width: 34, height: 34, objectFit: "contain" }}
            />
            <Typography sx={{ fontFamily: `"Inter", "Helvetica Neue", Arial, sans-serif`, fontWeight: 850, letterSpacing: "-0.04em", fontSize: { xs: 15, md: 18 }, textTransform: "uppercase" }}>
              {profile.name}
            </Typography>
          </Stack>

          {!isMobile && (
            <Stack direction="row" spacing={{ lg: 4, md: 2.5 }} alignItems="center">
              {navLinks.map((link) => (
                <Typography
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  sx={{
                    cursor: "pointer",
                    fontWeight: 500,
                    fontSize: 13,
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                    color: darkSurface && scrolled ? palette.inkMuted : palette.navySoft,
                    "&:hover": { color: palette.blue },
                  }}
                >
                  {link.label}
                </Typography>
              ))}
            </Stack>
          )}

          {isMobile && (
            <IconButton onClick={() => setOpen(true)} color="inherit" aria-label="open menu">
              <MenuIcon />
            </IconButton>
          )}

          {!isMobile && (
            <Typography
              component="button"
              type="button"
              onClick={() => handleNav("#contact")}
              sx={{
                borderRadius: 999,
                bgcolor: palette.navy,
                color: palette.inkText,
                border: `1px solid ${palette.surfaceTint72}`,
                boxShadow: `inset 0 1px 0 ${palette.surfaceTint72}, 0 8px 24px ${palette.navyTint22}`,
                backdropFilter: "blur(10px)",
                px: 2.5,
                py: 1.25,
                cursor: "pointer",
                fontSize: 12,
                fontWeight: 700,
                "&:hover": { bgcolor: palette.blue },
              }}
            >
              Let's talk
            </Typography>
          )}
        </Toolbar>
      </Container>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <List sx={{ width: 240, pt: 2 }}>
          {navLinks.map((link) => (
            <ListItem key={link.href} disablePadding>
              <ListItemButton onClick={() => handleNav(link.href)}>
                <ListItemText primary={link.label} />
              </ListItemButton>
            </ListItem>
          ))}
          <ListItem sx={{ mt: 1 }}>
          </ListItem>
        </List>
      </Drawer>
    </AppBar>
  );
}
