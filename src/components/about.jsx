import Skills from './SkillMarque'
import portrait from '../../images/profile.png'

export default function About() {
  return (
    <>
      <section id="aboutSection" className="wrap about" data-aos="lift">
        <div className="about-card">
          <div className="identity">
            <img data-aos="pop" src={portrait} width="80" height="80" alt="Ifeanyi Joseph"/>
            <h2>About me<span>.</span></h2>
          </div>
          <div>
            <p>I’m Ifeanyi Joseph, a full-stack developer based in Nigeria. I like working on both sides of a web app, from designing the screens people use to building the APIs that power them.</p>
            <p>I use React and TypeScript for the interface and Node.js, Express, and MongoDB for the backend. I also work with Firebase and Supabase for authentication and real-time updates, and deploy apps on Linux VPS servers.</p>
          </div>
        </div>
      </section>
      <Skills/>
    </>
  )
}
