import { Routes, Route, Navigate } from "react-router-dom";

import Events from "./app/events/page";
import useAuthGuard from "./hooks/protectedRoutes";
import Login from "./auth/login/page";
import AuthLayout from "./components/auth-layout";
import RootLayout from "./layout/commonLayout/Layout";
import ProtectRoutes from "./hooks/protectedRoutes";
import FleetList from "./app/fleets/fleetList/FleetList";
function App() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/sos" element={<SingleSignOn />} />
      </Route>

      {/* <Route element={<ProtectRoutes />}> */}
        <Route path="/" element={<RootLayout />}>
          <Route path="/dashboard" element={<Events />} />
           <Route path="/fleets" element={<FleetList />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
