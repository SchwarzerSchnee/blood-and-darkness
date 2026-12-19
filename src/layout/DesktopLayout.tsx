import type { ReactNode } from 'react'
import { DesktopSidebar } from './DesktopSidebar'

interface DesktopLayoutProps {
  children: ReactNode
}

export function DesktopLayout({ children }: DesktopLayoutProps) {
  return (
    <div data-layout='desktop'>
      <aside>
        <DesktopSidebar />
      </aside>
      <main>
        {children}
      </main>
    </div>
  )
}