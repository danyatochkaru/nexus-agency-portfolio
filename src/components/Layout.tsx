import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollToTop from './ScrollToTop'
import SmoothScroll from './SmoothScroll'
import ContactModal from './ContactModal'
import { useContactLinks } from '../hooks/useContactLinks'

export default function Layout() {
  // Перехват кликов по mailto:/tel: ссылкам на всём сайте
  useContactLinks()

  return (
    <>
      <SmoothScroll />
      <ScrollToTop />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <ContactModal />
    </>
  )
}