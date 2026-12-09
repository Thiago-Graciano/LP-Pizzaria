import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { useSmoothScroll } from './lib/useSmoothScroll'
import { Cta } from './sections/Cta'
import { Hero } from './sections/Hero'
import { Menu } from './sections/Menu'
import { Order } from './sections/Order'
import { Oven } from './sections/Oven'
import { Reviews } from './sections/Reviews'

export default function App() {
  useSmoothScroll()
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Menu />
        <Oven />
        <Order />
        <Reviews />
        <Cta />
      </main>
      <Footer />
    </>
  )
}
