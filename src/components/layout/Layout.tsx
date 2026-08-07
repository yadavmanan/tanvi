import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { MobileActionBar } from './MobileActionBar'
import { PromoStrip } from '../content/PromoStrip'
import { CustomCursor } from './CustomCursor'
import { CLINIC } from '../../data/clinic'

export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
      <CustomCursor />
      <PromoStrip text={CLINIC.promoText} enabled={CLINIC.promoEnabled} />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <MobileActionBar />
    </>
  )
}
