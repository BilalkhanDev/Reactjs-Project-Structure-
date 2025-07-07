import { Routes, Route, Navigate } from "react-router-dom";
import useAuthGuard from "./hooks/protectedRoutes";
import Login from "./auth/login/page";
import AuthLayout from "./components/auth-layout";
import RootLayout from "./layout/commonLayout/Layout";
import ProtectRoutes from "./hooks/protectedRoutes";
import FleetList from "./app/fleets/fleetList/FleetList";
import SingleSignOn from "./auth/sos/page";
import NotFound from "./app/common/notFound";
import Dashboard from "./app/dashboard/page";

function App() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/sos" element={<SingleSignOn />} />
      </Route>

      <Route element={<ProtectRoutes />}>
        <Route path="/" element={<RootLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/fleets" element={<FleetList />} />
        </Route>
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
