import type { ReactNode } from 'react'
import { DesktopSidebar } from './DesktopSidebar'

interface DesktopLayoutProps {
  children: ReactNode
}

export function DesktopLayout({ children }: DesktopLayoutProps) {
  return (
    <div>
      <DesktopSidebar />
      {children}
    </div>
  )
}