import { Outlet, useLocation } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import NavBar from './NavBar'
import BottomTabBar from './BottomTabBar'
import Footer from './Footer'

export default function Shell() {
  const { pathname } = useLocation()
  const mainRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  useEffect(() => {
    const els = mainRef.current?.querySelectorAll('.reveal')
    if (!els) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            observer.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])

  return (
    <div className="min-h-screen flex flex-col bg-obsidian">
      <NavBar />
      <main ref={mainRef} className="flex-1 pb-20 md:pb-0">
        <Outlet />
      </main>
      <Footer />
      <BottomTabBar />
    </div>
  )
}
