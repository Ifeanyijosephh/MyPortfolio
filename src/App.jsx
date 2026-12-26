import AOS from 'aos'
import Header from './components/headerNav'
import Hero from './components/Hero'
import About from './components/about'
import ContactForm from './components/contact'
import Project from './components/project'
import Footer from './components/footer'

// AOS installs global listeners, so initialize it once after React mounts the page.
let initialized = false
function initializeScrollEffects(main) {
  if (!main || initialized) return
  initialized = true
  AOS.init({ once: false, offset: -8, throttleDelay: 40, disableMutationObserver: true })
  document.fonts.ready.then(() => AOS.refresh())
}

function App() {
  return (
    <>
      <Header />
      <main ref={initializeScrollEffects}>
        <Hero />
        <Project />
        <About />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}

export default App


