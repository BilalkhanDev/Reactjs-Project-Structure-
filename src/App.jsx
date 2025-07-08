import { Routes, Route, Navigate } from "react-router-dom";

import Events from "./app/events/page";
import useAuthGuard from "./hooks/protectedRoutes";
import Login from "./auth/login/page";
import AuthLayout from "./components/auth-layout";
import RootLayout from "./layout/commonLayout/Layout";
import ProtectRoutes from "./hooks/protectedRoutes";
import FleetList from "./app/fleets/fleetList/FleetList";
import FleetForm from "./app/fleets/fleetForms/page";
import FleetInfo from "./app/fleets/fleetForms/basicDetails/fleetInfo";
function App() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
      </Route>

      <Route element={<ProtectRoutes />}>
        <Route path="/" element={<RootLayout />}>
          <Route path="/dashboard" element={<Events />} ></Route>
           <Route path="/fleets" element={<FleetList />} ></Route>
           
           <Route path="/fleet-form" element={<FleetForm />} />
           <Route path="/fleet-info" element={<FleetInfo />} />

        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
