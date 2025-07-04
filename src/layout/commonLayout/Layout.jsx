import { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { getEvents } from '../../data'
import { ApplicationLayout } from './Application-layout'

export default function RootLayout() {
  const [events, setEvents] = useState([])

  useEffect(() => {
    async function fetchEvents() {
      const data = await getEvents()
      setEvents(data)
    }

    fetchEvents()
  }, [])

  return <ApplicationLayout events={events}><Outlet /></ApplicationLayout>
}
