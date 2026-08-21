import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/public/LandingPage";
import FlightSelection from "./pages/passenger/FlightSelection";
import PassengerDashboard from "./pages/passenger/PassengerDashboard";
import Navigation from "./pages/passenger/Navigation";
import Services from "./pages/passenger/Services";
import AIAssistant from "./pages/passenger/AIAssistant";
import Emergency from "./pages/passenger/Emergency";
import Translator from "./pages/passenger/Translator";
import StaffDashboard from "./pages/staff/StaffDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<LandingPage />} />

        <Route path="/flights" element={<FlightSelection />} />

        <Route path="/passenger" element={<PassengerDashboard />} />

        <Route path="/navigation" element={<Navigation />} />
        <Route path="/services" element={<Services />} />
        <Route path="/ai-assistant" element={<AIAssistant />} />
        <Route path="/emergency" element={<Emergency />} />
        <Route path="/translator" element={<Translator />}/>
        <Route path="/staff" element={<StaffDashboard />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;