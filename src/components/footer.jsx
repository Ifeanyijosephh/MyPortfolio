import { ArrowUp } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="wrap">
      © {new Date().getFullYear()} Ifeanyi Joseph
      <a href="#heroSection">Back to top <ArrowUp size={16}/></a>
    </footer>
  )
}
