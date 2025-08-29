import { BrowserRouter as Router, Routes, Route } from "react-router";
import HomePage from "./Pages/HomePage";
import LoginPage from "./Authenticate/LoginPage";
import RegisterPage from "./Authenticate/RegisterPage";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Home page as the entry page */}
        <Route path="/" element={<LoginPage />} />

        {/* Auth pages */}
        <Route path="/HomePage" element={<HomePage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </Router>
  );
}
