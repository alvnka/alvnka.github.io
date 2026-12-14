import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import DevicesIcon from "@mui/icons-material/Devices";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { services } from "../data/content";

const serviceIcons = [
  <DevicesIcon />,
  <AutoAwesomeIcon />,
  <RocketLaunchIcon />,
];

export default function Services() {
  return (
    <Box
      id="services"
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: "background.default",
      }}
    >
      <Container maxWidth="lg">
        <Stack alignItems="center" textAlign="center" spacing={1.5} mb={{ xs: 4, md: 6 }}>
          <Typography variant="h2" sx={{ fontSize: { xs: "2.2rem", md: "3rem" } }}>
            What can we build together?
          </Typography>
          <Typography variant="body1" color="text.secondary" maxWidth={620}>
            Whether you need a stronger digital presence, a better existing system or
            a complete product, we can start with the need you have right now.
          </Typography>
        </Stack>

        <Grid container spacing={3}>
          {services.map((service, index) => (
            <Grid item xs={12} md={4} key={service.title}>
              <Paper
                variant="outlined"
                sx={{
                  height: "100%",
                  p: { xs: 3, md: 3.5 },
                  borderRadius: 4,
                  bgcolor: "background.paper",
                  transition: "transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    borderColor: "primary.main",
                    boxShadow: 4,
                  },
                }}
              >
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 2,
                    display: "grid",
                    placeItems: "center",
                    mb: 2.5,
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                  }}
                >
                  {serviceIcons[index]}
                </Box>

                <Typography variant="h5" fontWeight={800} mb={1.5}>
                  {service.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" lineHeight={1.75} mb={2.5}>
                  {service.description}
                </Typography>

                <Stack spacing={1}>
                  {service.items.map((item) => (
                    <Stack key={item} direction="row" spacing={1} alignItems="flex-start">
                      <CheckCircleOutlineIcon
                        sx={{ fontSize: 18, color: "primary.main", mt: "2px" }}
                      />
                      <Typography variant="body2" color="text.secondary">
                        {item}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
