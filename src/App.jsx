import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./auth/login/page";
import AuthLayout from "./components/auth-layout";
import RootLayout from "./layout/commonLayout/Layout";
import ProtectRoutes from "./hooks/protectedRoutes";
import FleetList from "./app/fleets/fleetList/FleetList";
import Overview from "./app/fleets/fleetDetail/overview";
import Specifications from "./app/fleets/fleetDetail/specifications";
import Inspection from "./app/fleets/fleetDetail/inspections";
import FleetDetails from "./app/fleets/fleetDetail/page";
import FleetForm from "./app/fleets/fleetForms/page";
import FleetInfo from "./app/fleets/fleetForms/basicDetails/fleetInfo";
import SingleSignOn from "./auth/sos/page";
import NotFound from "./app/common/notFound";
import Dashboard from "./app/dashboard/page";
import ServiceForm from "./app/fleets/serviceForm";
import IssueModal from "./app/fleets/issue-modal";

function App() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/sos" element={<SingleSignOn />} />
      </Route>

      <Route element={<ProtectRoutes />}>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Dashboard />} />
           <Route path="/fleets" element={<FleetList />} />
           <Route path="/fleets/:fleetId" element={<FleetDetails/>}/>
           <Route path="/fleets/add" element={<FleetInfo />} />
           <Route path="/fleet-form" element={<FleetForm />} />
           <Route path="/fleets/:id/edit" element={<FleetForm />} />
        <Route path="/fleet/:fleetId/add-service" element={<ServiceForm />} />
        <Route path="/add-service/:serviceId?" element={<ServiceForm />} />
         <Route path="/add-issue/:issueId?" element={<IssueModal />} />


        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
      {/* <Route path="*" element={<Navigate to="/login" replace />} /> */}
    </Routes>
  );
}

export default App;

