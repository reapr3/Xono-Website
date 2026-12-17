import { BrowserRouter, Routes, Route } from "react-router-dom";
//
// import Dashboard from "./pages/Dashboard";
 import LandingPage from "./pages/landing-page";
// import SignUp from "./pages/SignUp";
// import Login from "./pages/Login";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="landing-page" element={<LandingPage />} />
      </Routes>
    </BrowserRouter>
  );
}
