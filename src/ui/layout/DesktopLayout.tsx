import type { ReactNode } from 'react'

import { Navigation } from '../navigation/Navigation'

interface DesktopLayoutProps {
  children: ReactNode
}

export function DesktopLayout({ children }: DesktopLayoutProps) {
  return (
    <div data-layout='desktop' className='flex min-h-screen'>
      <aside>
        <Navigation />
      </aside>
      <main className='min-w-0 flex-1 px-8 py-10'>
        {children}
      </main>
    </div>
  )
}