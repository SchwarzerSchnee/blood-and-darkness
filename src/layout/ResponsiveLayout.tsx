
import type { ReactNode } from 'react'
import { useIsMobile } from '../app/useIsMobile'
import { DesktopLayout } from './DesktopLayout'
import { MobileLayout } from './MobileLayout'

interface ResponsiveLayoutProps {
  desktop: ReactNode
  mobile: ReactNode
}

export function ResponsiveLayout({
  desktop,
  mobile,
}: ResponsiveLayoutProps) {
  const isMobile = useIsMobile()

  if (isMobile) {
    return <MobileLayout>{mobile}</MobileLayout>
  }

  return <DesktopLayout>{desktop}</DesktopLayout>
}
