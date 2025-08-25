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
import VendorForm from '../app/vendors/VenderForm'
import ServiceAreaList from '../app/service-area/ServiceAreaList'
import ServiceAreaForm from '../app/service-area/ServiceAreaForm'
import EquipmentsList from '../app/equipments/EquipmentsList'
import EquipmentsForm from '../app/equipments/EquipmentsForm'
import LosList from '../app/levelOfService/LosList'
import LosForm from '../app/levelOfService/LosForm'
import SpaceTypeList from '../app/spaceType/SpaceTypeList'
import SpaceTypeForm from '../app/spaceType/SpaceTypeForm'
import ServiceTaskList from '../app/serviceTask/ServiceTaskList'
import InspectionDetails from '../app/fleet/details/InspectionDetails'
import VendorsList from '../app/vendors/VendorsList'
import FundingSourceList from '../app/fundingSource/FundingSourceList'
import FundingSourceForm from '../app/fundingSource/FundingSourceForm'
import GoogleMapAddressSelector from '../app/mapTesting/testing'
import RolesForm from '../app/roles/rolesForm'
import RolesList from '../app/roles/rolesList'
import RolesListTable from '../app/roles/rolesListTable'
import GetGooglePolyline from '../app/common/polyline/getUseGooglePolyline'
import GoogleDirectionService from '../app/mapTesting/GoogleDirectionService'
import Testing from '../app/mapTesting/testing'
import ServiceTaskForm from '../app/serviceTask/ServiceTaskForm'


const AppRoutes = (
  <Route element={<ProtectedRoutes />}>
    <Route path="/" element={<RootLayout />}>
    {/* Dashboard */}
      <Route index element={<Dashboard />} />
      {/* Fleet routes */}
      <Route path="fleets" element={<FleetList />} />
      <Route path="fleets/add" element={<OverviewForm />} />
      <Route path="fleets/:fleetId" element={<Fleet/>} />
      <Route path="fleets/:id/edit" element={<FleetForm />} />
      {/* service routes */}
      <Route path="fleets/:id/service/add" element={<ServiceForm />} />
       <Route path="fleets/:fleetId/service/:serviceId/edit" element={<ServiceForm />} />
       {/* Inspection routes */}
      <Route path="fleets/:fleetId/inspection/:inspectionId"  element={<InspectionForm />} />
      <Route path="fleets/inspection-details/:id"  element={<InspectionDetails />} />
      {/* Driver routes */}
      <Route path="drivers" element={<DriverList/>} />
      <Route path="drivers/add" element={< DriverForm/>}/>
     <Route path="drivers/:id" element={<DriverForm />} />
     {/* Document routes */}
     <Route path="documents" element={<Document/>} />
     {/* ServiceTaskList routes */}
     <Route path="service" element={<ServiceTaskList/>} />
     <Route path="service/add" element={<ServiceTaskForm/>} />
     <Route path='service/edit/:id' element={< ServiceTaskForm/>} />
     {/* Vendor route */}
      <Route path='vendors' element={< VendorsList/>} />
      <Route path="vendors/add" element={<VendorForm/>} />
      <Route path='vendors/edit/:id' element={< VendorForm/>} />
      {/* Level of Service routes */}
      <Route path="los" element={<LosList/>}/>
      <Route path="los/add" element={<LosForm/>}/>
      <Route path="los/:losId/edit" element={< LosForm/>}/>
      {/* SpcaeType */}
      <Route path="spaceType" element={<SpaceTypeList/>}/>
      <Route path="spaceType/add" element={<SpaceTypeForm/>}/>
      <Route path="spaceType/:spaceTypeId/edit" element={< SpaceTypeForm/>}/>
      {/* Service Area */}
      <Route path='service-area' element={<ServiceAreaList />} />
      <Route path='service-area/add' element={< ServiceAreaForm/>} />
      <Route path='service-area/edit/:id' element={< ServiceAreaForm/>} />
      {/* Equipments */}
      <Route path='equipments' element={<EquipmentsList />} />
      <Route path='equipments/add' element={< EquipmentsForm/>} />
      <Route path='equipments/edit/:id' element={< EquipmentsForm/>} />
      {/* Funding Source */}
       <Route path="fundingSource" element={<FundingSourceList/>}/>
      <Route path="fundingSource/add" element={<FundingSourceForm/>}/>
      <Route path="fundingSource/:fsId/edit" element={< FundingSourceForm/>}/>
      {/* Testing */}
        <Route path="testing" element={< Testing/>}/>
        <Route path="googleDirection" element={<GoogleDirectionService/>}/>
      {/* Roles */}
      <Route path='roles' element={<RolesList />} />
      <Route path='roles/add' element={< RolesForm/>} />
      <Route path='roles/edit/:id' element={< RolesListTable/>} />
      
      <Route path='poly-line' element={<GetGooglePolyline/>} />
    </Route>
  </Route>
)

export default AppRoutes
