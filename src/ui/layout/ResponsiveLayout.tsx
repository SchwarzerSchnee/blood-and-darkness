import { Outlet } from 'react-router'
import { useIsMobile } from '../hooks/useIsMobile'
import { DesktopLayout } from './DesktopLayout'
import { MobileLayout } from './MobileLayout'

export function ResponsiveLayout() {
  const isMobile = useIsMobile()

  if (isMobile) {
    return (
      <MobileLayout>
        <Outlet />
      </MobileLayout>
    )
  }

  return (
    <DesktopLayout>
      <Outlet />
    </DesktopLayout>
  )
}