import { ArrowDown, Mail, MapPin } from 'lucide-react'
import { FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6'
import Computer from './Computer'

// Keep the complete text in the layout while each character appears.
function TypedText({ children, start, speed }) {
  return (
    <span className="typed">
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {Array.from(children, (char, index) => (
          <span key={index} className="letter" style={{ animationDelay: `${start + speed * index}ms` }}>
            {char}
          </span>
        ))}
      </span>
    </span>
  )
}

export default function Hero() {
  return (
    <section id="heroSection" className="hero wrap">
      <div>
        <h1><TypedText start={0} speed={48}>Ifeanyi Joseph.</TypedText></h1>
        <p className="role"><TypedText start={750} speed={36}>Full-stack Developer</TypedText></p>
        <p className="intro"><TypedText start={1500} speed={14}>I build responsive websites and web apps with React, TypeScript, and Node.js.</TypedText></p>
        <div className="actions" data-aos="rise" data-aos-once="true">
          <a className="button" href="#projectSection">View projects <ArrowDown size={18}/></a>
          <a className="button outline" href="#contactSection"><Mail size={18} strokeWidth={2.7}/> Get in touch</a>
        </div>
        <div className="socials" data-aos="rise" data-aos-once="true">
          <a href="https://github.com/ifeanyijosephh" aria-label="GitHub"><FaGithub/></a>
          <a href="https://www.linkedin.com/in/ifeanyichukwu-joseph-orji-234826360/" aria-label="LinkedIn"><FaLinkedin/></a>
          <a href="https://x.com/ifeanyiijosephh" aria-label="X">
            <FaXTwitter/>
          </a>
          <span><MapPin size={16} strokeWidth={2.7}/> Nigeria</span>
        </div>
      </div>
      <div className="illustration" data-aos="pop" data-aos-once="true">
        <Computer/>
      </div>
    </section>
  )
}
