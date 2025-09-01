// routes/authRoutes.js
import { Route } from 'react-router-dom'
import Login from '../auth/components/Login'
import AuthLayout from '../layout/auth/AuthLayout'



const AuthRoutes = (
  <Route element={<AuthLayout />}>
    <Route path="/login" element={<Login />} />
  </Route>
)

export default AuthRoutes
