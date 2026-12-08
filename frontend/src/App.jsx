
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";

import Overview from "./pages/Overview";
import Prediction from "./pages/Prediction";
import Analytics from "./pages/Analytics";
import FleetPlanning from "./pages/FleetPlanning";
import ModelInsights from "./pages/ModelInsights";
import PredictionHistory from "./pages/PredictionHistory";

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/prediction" element={<Prediction />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/fleet-planning" element={<FleetPlanning />} />
          <Route path="/model-insights" element={<ModelInsights />} />
          <Route path="/history" element={<PredictionHistory />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;
