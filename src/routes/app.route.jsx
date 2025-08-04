// routes/appRoutes.js
import { Route } from 'react-router-dom'

import ProtectedRoutes from 'hooks/ProtectedRoutes'

import Dashboard from '../app/dashboard/Dashboard'
import RootLayout from '../layout/common/RootLayout'
import FleetList from '../app/fleet/list/FleetList'
import FleetForm from '../app/fleet/forms/FleetForm'
import ServiceForm from '../app/fleet/forms/ServiceForm'
import Fleet from '../app/fleet/Fleet'
import OverviewForm from '../app/fleet/forms/OverviewForm'
import InspectionForm from '../app/fleet/forms/InspectionForm'
import DriverList from '../app/driver/DriverList'
import DriverForm from '../app/driver/DriverForm'
import Document from '../app/documents/Document'
import Vendors from '../app/vendors/Vendors'
import VendorForm from '../app/vendors/VenderForm'
import ServiceAreaList from '../app/service-area/ServiceAreaList'
import ServiceAreaForm from '../app/service-area/ServiceAreaForm'
import EquipmentsList from '../app/equipments/EquipmentsList'
import EquipmentsForm from '../app/equipments/EquipmentsForm'


const AppRoutes = (
  <Route element={<ProtectedRoutes />}>
    <Route path="/" element={<RootLayout />}>
      <Route index element={<Dashboard />} />
      <Route path="fleets" element={<FleetList />} />
      <Route path="fleets/add" element={<OverviewForm />} />
      <Route path="fleets/:fleetId" element={<Fleet/>} />
      <Route path="fleets/:id/edit" element={<FleetForm />} />
      <Route path="fleets/:id/service/add" element={<ServiceForm />} />
       <Route path="fleets/:fleetId/service/:serviceId/edit" element={<ServiceForm />} />
       {/* Inspection routes */}
      <Route path="fleets/:fleetId/inspection/:inspectionId"  element={<InspectionForm />} />
      <Route path="drivers" element={<DriverList/>} />
      <Route path="drivers/add" element={< DriverForm/>}/>
     <Route path="drivers/:driverId/edit" element={<DriverForm />} />
     <Route path="documents" element={<Document/>} />
      <Route path='vendors' element={<Vendors />} />
      <Route path="vendors/add" element={<VendorForm/>} />
      <Route path='service-area' element={<ServiceAreaList />} />
      <Route path='service-area/add' element={< ServiceAreaForm/>} />
      <Route path='equipments' element={<EquipmentsList />} />
      <Route path='equipments/add' element={< EquipmentsForm/>} />
    </Route>
  </Route>
)

export default AppRoutes
