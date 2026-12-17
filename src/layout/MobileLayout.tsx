import type { ReactNode } from 'react'

interface MobileLayoutProps {
  children: ReactNode
}

export function MobileLayout({ children }: MobileLayoutProps) {
  return <div>{children}</div>
}