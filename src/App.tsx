import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/landing-page.tsx";
import ContactPage from "./pages/Contact-page.tsx";
import ProjectsPage from "./pages/Projects-page";

export default function App() {
  return (
    <BrowserRouter>
    <Routes>
    <Route path="/" element={<LandingPage />} />
    <Route path="/projects" element={<ProjectsPage />} />
    <Route path="/contact" element={<ContactPage />} />
    </Routes>
    </BrowserRouter>
  );
}
