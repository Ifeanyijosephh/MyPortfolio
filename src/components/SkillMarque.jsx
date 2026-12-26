import { useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { FcLinux } from 'react-icons/fc'
import {
  SiReact, SiTailwindcss, SiTypescript, SiGit, SiFirebase,
  SiSupabase, SiMongodb, SiExpress, SiNodedotjs,
} from 'react-icons/si'
import telegraf from '../../images/telegraf.svg'

const rows = [
  [
    ['React', SiReact, '#61dafb'],
    ['TypeScript', SiTypescript, '#478ee4'],
    ['Tailwind CSS', SiTailwindcss, '#38bdf8'],
    ['Git', SiGit, '#f55a39'],
    ['Telegraf.js'],
    ['Linux VPS', FcLinux],
  ],
  [
    ['Node.js', SiNodedotjs, '#80ce58'],
    ['Express.js', SiExpress],
    ['MongoDB', SiMongodb, '#4ec264'],
    ['Firebase', SiFirebase, '#ffb719'],
    ['Supabase', SiSupabase, '#3ecf8e'],
  ],
]

function SkillRow({ skills }) {
  return (
    <div className="track">
      {[0, 1, 2].map(copy => (
        <ul key={copy} aria-hidden={copy !== 0}>
          {skills.map(([name, Icon, color]) => (
            <li key={name}>
              {Icon ? <Icon size={32} color={color} aria-hidden="true"/> :
                <img src={telegraf} width="32" height="32" alt=""/>}
              {name}
            </li>
          ))}
        </ul>
      ))}
    </div>
  )
}

export default function Skills() {
  const [paused, setPaused] = useState(false)
  return (
    <section className="wrap block" id="skillSection">
      <div className="skills-heading" data-aos="rise">
        <h2>Skills & tools<span>.</span></h2>
        <button className="motion-toggle" aria-label={paused ? 'Play scrolling' : 'Pause scrolling'}
          onClick={() => setPaused(!paused)}>
          {paused ? <Play size={18}/> : <Pause size={18}/>}
        </button>
      </div>
      <div data-aos="lift" className={paused ? 'skills paused' : 'skills'}>
        {rows.map(row => <SkillRow key={row[0][0]} skills={row}/>)}
      </div>
    </section>
  )
}
