import { BrowserRouter, Routes, Route } from "react-router-dom";
import AttendanceCalculator from "./pages/AttendanceCalculator";
import PercentageCalculator from "./pages/PercentageCalculator";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import CGPACalculator from "./pages/CGPACalculator";
import SGPACalculator from "./pages/SGPACalculator";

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

<Route
  path="/sgpa-calculator"
  element={<SGPACalculator />}
/>

<Route
  path="/percentage-calculator"
  element={<PercentageCalculator />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;