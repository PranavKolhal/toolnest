import { BrowserRouter, Routes, Route } from "react-router-dom";
import AttendanceCalculator from "./pages/AttendanceCalculator";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import CGPACalculator from "./pages/CGPACalculator";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cgpa-calculator" element={<CGPACalculator />} />
        <Route
  path="/attendance-calculator"
  element={<AttendanceCalculator />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;