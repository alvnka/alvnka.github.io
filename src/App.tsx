import CssBaseline from "@mui/material/CssBaseline";
import GlobalStyles from "@mui/material/GlobalStyles";
import { ThemeProvider } from "@mui/material/styles";
import Box from "@mui/material/Box";
import theme, { palette } from "./theme/theme";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Summary from "./components/Summary";
import Services from "./components/Services";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalStyles
        styles={{
          "*": {
            scrollbarWidth: "thin",
            scrollbarColor: `${palette.maroon} ${palette.background}`,
          },
          "*::-webkit-scrollbar": {
            width: 10,
            height: 10,
          },
          "*::-webkit-scrollbar-track": {
            background: palette.background,
          },
          "*::-webkit-scrollbar-thumb": {
            background: palette.maroon,
            borderRadius: 999,
            border: `3px solid ${palette.background}`,
          },
          "*::-webkit-scrollbar-thumb:hover": {
            background: palette.maroonDark,
          },
        }}
      />
      <Navbar />
      <Box component="main">
        <Hero />
        <Summary />
        <Services />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </Box>
      <Footer />
    </ThemeProvider>
  );
}

export default App;
