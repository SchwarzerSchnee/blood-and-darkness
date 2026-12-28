import { useIsMobile } from '../hooks/useIsMobile'
import { Home } from './Home'
import { MobileHome } from './MobileHome'

export function ResponsiveHome() {
  const isMobile = useIsMobile()

  return isMobile ? <MobileHome /> : <Home />
}