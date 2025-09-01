import Dashboard from "../../app/dashboard/Dashboard";

export const routesConfig = [
  { path: '/', roles: ['*'], element: <Dashboard /> },

  // For protected Roputes just add related roles
  // { path: '/fleets', roles: [ROLES_TYPES.ADMIN, ROLES_TYPES.DRIVER, ROLES_TYPES.OPERATOR], element: <FleetList /> },

];
