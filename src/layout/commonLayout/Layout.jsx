import { Outlet } from 'react-router-dom'
import { ApplicationLayout } from './Application-layout'

export default function RootLayout() {
  return <ApplicationLayout> <Outlet /> </ApplicationLayout>
}
