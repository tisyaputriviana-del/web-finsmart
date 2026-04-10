import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { UserProvider } from "./context/UserContext";

// --- Import Halaman Auth ---
import Login from "./pages/Auth/Login.jsx";
import Register from "./pages/Auth/Register.jsx";

// --- Import Halaman Utama ---
import Dashboard from "./pages/Dashboard/DashboardDesktop.jsx";
import Profile from "./pages/Profile/ProfileDesktop.jsx";
import Calculator from "./pages/Calculator/CalculatorDesktop.jsx";
import Learning from "./pages/learning/Learning.jsx";

// --- Import Halaman Modul ✅ ---
import ManajemenHutang from "./pages/learning/ManajemenHutang.jsx";
import DasarInvestasi from "./pages/learning/DasarInvestasi.jsx";
import DasarPenganggaran from "./pages/learning/DasarPenganggaran.jsx";

function App() {
  return (
    <UserProvider>
      <Router basename="/finsmart-web" future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes>
          {/* Route Auth */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Route Utama */}
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/learning" element={<Learning />} />
          <Route path="/calculator" element={<Calculator />} />

          {/* Route Modul Learning ✅ */}
          <Route path="/learning/manejemen-hutang" element={<ManajemenHutang />} />
          <Route path="/learning/dasar-investasi" element={<DasarInvestasi />} />
          <Route path="/learning/dasar-penganggaran" element={<DasarPenganggaran />} />
        </Routes>
      </Router>
    </UserProvider>
  );
}

export default App;