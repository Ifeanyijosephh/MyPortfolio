import { ArrowUpRight } from 'lucide-react'
import acct from '../../images/acctzhub.png'
import omega from '../../images/omega.jpg'

const projects = [
  {name: 'AcctzHub', image: acct, url: 'https://acctzhub.com', type: 'Web app',
    description: 'A digital storefront for virtual numbers, VPNs, streaming subscriptions, and social media accounts.'},
  {name: 'OmegaXmarketplace', image: omega, url: 'https://omegaxmarketplace.com', type: 'Marketplace',
    description: 'A marketplace where customers use a wallet to purchase virtual phone numbers and social media accounts.'}
]

export default function Project() {
  return (
    <section id="projectSection" className="wrap block">
      <h2 data-aos="rise">Selected projects<span>.</span></h2>
      <div className="grid">
        {projects.map(({name, image, url, type, description}) =>
          <a data-aos="lift" className="project" href={url} key={name} target="_blank" rel="noopener noreferrer">
            <div className="preview"><img src={image} alt="" width="1920" height="1080"/></div>
            <h3>{name} <ArrowUpRight/></h3>
            <p>{description}</p>
            <small>{type}</small>
          </a>
        )}
      </div>
    </section>
  )
}
