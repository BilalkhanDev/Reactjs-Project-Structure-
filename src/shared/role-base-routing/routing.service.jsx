// routes/routeConfig.js
import Dashboard from "../../app/dashboard/Dashboard";
import FleetList from '../../app/fleet/list/FleetList'
import OverviewForm from '../../app/fleet/forms/OverviewForm';
import FleetForm from '../../app/fleet/forms/FleetForm';
import ServiceForm from '../../app/fleet/forms/ServiceForm';
import Fleet from '../../app/fleet/Fleet';
import InspectionForm from '../../app/fleet/forms/InspectionForm';
import InspectionDetails from '../../app/fleet/details/InspectionDetails';
import DriverList from '../../app/driver/DriverList';
import DriverForm from '../../app/driver/DriverForm';
import Document from '../../app/documents/Document';
import ServiceTaskList from '../../app/serviceTask/ServiceTaskList';
import ServiceTaskForm from '../../app/serviceTask/ServiceTaskForm';
import VendorsList from '../../app/vendors/VendorsList';
import VendorForm from '../../app/vendors/VenderForm';
import LosList from '../../app/levelOfService/LosList';
import LosForm from '../../app/levelOfService/LosForm';
import SpaceTypeList from '../../app/spaceType/SpaceTypeList';
import SpaceTypeForm from '../../app/spaceType/SpaceTypeForm';
import ServiceAreaList from '../../app/service-area/ServiceAreaList';
import ServiceAreaForm from '../../app/service-area/ServiceAreaForm';
import EquipmentsList from '../../app/equipments/EquipmentsList';
import EquipmentsForm from '../../app/equipments/EquipmentsForm';
import FundingSourceList from '../../app/fundingSource/FundingSourceList';
import FundingSourceForm from '../../app/fundingSource/FundingSourceForm';
import RolesList from '../../app/roles/rolesList';
import RolesForm from '../../app/roles/rolesForm';
import RolesListTable from '../../app/roles/rolesListTable';
import Testing from '../../app/mapTesting/testing';
import GoogleDirectionService from '../../app/mapTesting/GoogleDirectionService';
import GetGooglePolyline from '../../app/common/polyline/getUseGooglePolyline';
import { ROLES_TYPES } from "../../constant/enums/role";

// Import components


export const routesConfig = [
  { path: '/', roles: ['*'], element: <Dashboard /> },

  // Fleet
  { path: '/fleets', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.DRIVER, ROLES_TYPES.OPERATOR], element: <FleetList /> },
  { path: '/fleets/add', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR], element: <OverviewForm /> },
  { path: '/fleets/:fleetId', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR], element: <Fleet /> },
  { path: '/fleets/:id/edit', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR], element: <FleetForm /> },
  { path: '/fleets/inspection-details/:id', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR, ROLES_TYPES.MECHANIC], element: <InspectionDetails /> },

  // Service
  { path: '/fleets/:id/service/add', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR, ROLES_TYPES.MECHANIC], element: <ServiceForm /> },
  { path: '/fleets/:fleetId/service/:serviceId/edit', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR, ROLES_TYPES.MECHANIC], element: <ServiceForm /> },
  { path: '/fleets/:fleetId/inspection/:inspectionId', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR, ROLES_TYPES.MECHANIC], element: <InspectionForm /> },

  // Drivers
  { path: '/drivers', roles: [ROLES_TYPES.ADMIN], element: <DriverList /> },
  { path: '/drivers/add', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR], element: <DriverForm /> },
  { path: '/drivers/:id', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR], element: <DriverForm /> },

  // Documents
  { path: '/documents', roles: ['*'], element: <Document /> },

  // Service Tasks
  { path: '/service', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR, ROLES_TYPES.MECHANIC], element: <ServiceTaskList /> },
  { path: '/service/add', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR, ROLES_TYPES.MECHANIC], element: <ServiceTaskForm /> },
  { path: '/service/edit/:id', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR, ROLES_TYPES.MECHANIC], element: <ServiceTaskForm /> },

  // Vendors
  { path: '/vendors', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR], element: <VendorsList /> },
  { path: '/vendors/add', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR], element: <VendorForm /> },
  { path: '/vendors/edit/:id', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR], element: <VendorForm /> },

  // Level of Service
  { path: '/los', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR], element: <LosList /> },
  { path: '/los/add', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR], element: <LosForm /> },
  { path: '/los/:losId/edit', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR], element: <LosForm /> },

  // Space Type
  { path: '/spaceType', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR], element: <SpaceTypeList /> },
  { path: '/spaceType/add', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR], element: <SpaceTypeForm /> },
  { path: '/spaceType/:spaceTypeId/edit', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR], element: <SpaceTypeForm /> },

  // Service Area
  { path: '/service-area', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR], element: <ServiceAreaList /> },
  { path: '/service-area/add', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR], element: <ServiceAreaForm /> },
  { path: '/service-area/edit/:id', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR], element: <ServiceAreaForm /> },

  // Equipments
  { path: '/equipments', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR], element: <EquipmentsList /> },
  { path: '/equipments/add', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR], element: <EquipmentsForm /> },
  { path: '/equipments/edit/:id', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR], element: <EquipmentsForm /> },

  // Funding Source
  { path: '/fundingSource', roles: [ROLES_TYPES.ADMIN], element: <FundingSourceList /> },
  { path: '/fundingSource/add', roles: [ROLES_TYPES.ADMIN], element: <FundingSourceForm /> },
  { path: '/fundingSource/:fsId/edit', roles: [ROLES_TYPES.ADMIN], element: <FundingSourceForm /> },

  // Roles
  { path: '/roles', roles: [ROLES_TYPES.ADMIN], element: <RolesList /> },
  { path: '/roles/add', roles: [ROLES_TYPES.ADMIN], element: <RolesForm /> },
  { path: '/roles/edit/:id', roles: [ROLES_TYPES.ADMIN], element: <RolesListTable /> },

  // Testing
  { path: '/testing', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR], element: <Testing /> },
  { path: '/googleDirection', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR], element: <GoogleDirectionService /> },
  { path: '/poly-line', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.OPERATOR], element: <GetGooglePolyline /> },
];
