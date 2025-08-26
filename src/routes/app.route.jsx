import { Route } from "react-router-dom";
import ProtectedRoutes from "hooks/ProtectedRoutes";
import RootLayout from "../layout/common/RootLayout";
import { routesConfig } from "../shared/role-base-routing/routing.service";


const AppRoutes = (
  <Route element={<ProtectedRoutes />}>
    <Route path="/" element={<RootLayout />}>
      {routesConfig?.map(({ path, element }) => (
        <Route key={path} path={path} element={element} />
      ))}
    </Route>
  </Route>
);

export default AppRoutes;
