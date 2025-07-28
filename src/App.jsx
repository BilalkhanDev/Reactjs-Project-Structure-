import { Routes, Route} from "react-router-dom";

import RootLayout from "./layout/commonLayout/Layout";
import ProtectRoutes from "./hooks/protectedRoutes";
import FleetList from "./app/fleets/fleetList/FleetList";
import FleetDetails from "./app/fleets/fleetCards/page";
import FleetForm from "./app/fleets/fleetForms/page";
import FleetInfo from "./app/fleets/fleetForms/basicInfo/page";
import SingleSignOn from "./auth/components/sos/page";
import NotFound from "./app/common/notFound";
import AuthLayout from "./layout/authLayout/layout";
import Dashboard from "./app/dashboard/Dashboard";
import Login from "./auth/components/login/page";
import ServiceForm from "./app/fleets/fleetForms/serviceHistory/page";

function App() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/sos" element={<SingleSignOn />} />
        <Route path='/login' element={<Login/>}/>
      </Route>
      <Route element={<ProtectRoutes />}>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="/fleets" element={<FleetList />} />
          <Route path="/fleets/:fleetId" element={<FleetDetails />} />
          <Route path="/fleets/add" element={<FleetInfo />} />
          <Route path="/fleet-form" element={<FleetForm />} />
          <Route path="/fleets/:id/edit" element={<FleetForm />} />
          <Route path="/fleet/:fleetId/add-service" element={<ServiceForm />} />
          <Route path="/add-service/:serviceId?" element={<ServiceForm />} />
        </Route>

      </Route>
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}

export default App;

