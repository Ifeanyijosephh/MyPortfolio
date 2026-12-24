import logo from '../../images/ifeco-wordmark.svg'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, FolderCode, House, Mail, Menu, Terminal, UserRound, X } from 'lucide-react'

const links = [
  ['heroSection', 'Home', House],
  ['projectSection', 'Projects', FolderCode],
  ['aboutSection', 'About', UserRound],
  ['skillSection', 'Skills', Terminal],
]
const mobileLinks = [...links, ['contactSection', 'Contact', Mail]]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [floating, setFloating] = useState(false)
  const [active, setActive] = useState('heroSection')
  const menu = useRef(null)

  useEffect(() => {
    const sections = [...document.querySelectorAll('main section[id]')]
    function update() {
      setFloating(window.scrollY > 0)
      const current = sections.filter(section => section.getBoundingClientRect().top <= 150).at(-1)
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
      setActive(atEnd ? 'contactSection' : current?.id || 'heroSection')
    }
    update()
    window.addEventListener('scroll', update)
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 761px)')
    function closeOnDesktop() {
      if (desktop.matches) menu.current.close()
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  return (
    <header className={floating ? 'floating' : undefined}>
      <div className="wrap bar">
        <a className="brand" href="#heroSection"><img src={logo} alt="Ifeco" width="104" height="22"/></a>
        <a className="button small" href="#contactSection">Let’s talk <ArrowUpRight size={17}/></a>
        <button className="toggle" aria-label="Open navigation" aria-expanded={open}
          aria-haspopup="dialog" aria-controls="mobile-menu"
          onClick={() => { menu.current.showModal(); setOpen(true) }}>
          <Menu/>
        </button>
        <nav className="desktop-links">
          {links.map(([id, name]) =>
            <a key={id} href={'#'+id} aria-current={active === id ? 'location' : undefined}>{name}</a>
          )}
        </nav>
      </div>
      <dialog ref={menu} id="mobile-menu" aria-label="Navigation" onClose={() => setOpen(false)}
        onClick={event => { if (event.target === menu.current) menu.current.close() }}>
        <div className="menu-panel">
          <div className="menu-heading">
            <img src={logo} alt="Ifeco" width="82" height="18"/>
            <button aria-label="Close navigation" onClick={() => menu.current.close()}><X/></button>
          </div>
          <nav>
            {mobileLinks.map(link => {
              const [id, name, Icon] = link
              return (
                <a key={id} href={'#'+id} onClick={() => menu.current.close()}
                  aria-current={active === id ? 'location' : undefined}>
                  <Icon size={21} aria-hidden="true"/>{name}
                </a>
              )
            })}
          </nav>
        </div>
      </dialog>
    </header>
  )
}
