
import { Route } from 'react-router-dom'
import PageNotFound from '../theme/components/no-data-palceholders/PageNotFound'
import AuthRoutes from './auth.route'
import AppRoutes from './app.route'




const AllRoutes = (
  <>
    {AuthRoutes}
    {AppRoutes}
    <Route path="*" element={<PageNotFound />} />
  </>
)

export default AllRoutes

