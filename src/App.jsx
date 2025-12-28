import useSmoothScroll from './hooks/useSmoothScroll'
import Hero from './sections/Hero'
import Work from './sections/Work'
import About from './sections/About'
import Contact from './sections/Contact'

export default function App() {
  useSmoothScroll()

  return (
    <>
      <Hero />
      <Work />
      <About />
      <Contact />
    </>
  )
}
