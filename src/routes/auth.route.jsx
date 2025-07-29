// routes/authRoutes.js
import { Route } from 'react-router-dom'
import SingleSignOn from '../auth/components/SingleSignOn'
import Login from '../auth/components/Login'
import AuthLayout from '../layout/auth/AuthLayout'



const AuthRoutes = (
  <Route element={<AuthLayout />}>
    <Route path="/sos" element={<SingleSignOn />} />
    <Route path="/login" element={<Login />} />
  </Route>
)

export default AuthRoutes
