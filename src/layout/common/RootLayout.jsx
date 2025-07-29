import { Outlet } from 'react-router-dom'
import { ApplicationLayout } from './ApplicationLayout'

export default function RootLayout() {
  return <ApplicationLayout> <Outlet /> </ApplicationLayout>
}
