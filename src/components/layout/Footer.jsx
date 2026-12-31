import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Brand } from "./Brand";
import { company, allServices } from "../../data/site";
export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__main">
        <div className="footer__brand">
          <Brand />
          <p>
            Compassionate, person-centered support that promotes dignity,
            inclusion and greater independence.
          </p>
          <Link className="footer__learn" to="/about"> 
            Discover VictoryLink <ArrowUpRight size={15} />
          </Link>
        </div>
        <div>
          <h3>Explore</h3>
          <ul>
            <li>
              <Link to="/about">About us</Link>
            </li>
            <li>
              <Link to="/services">Our services</Link> 
            </li>
            <li>
              <Link to="/careers">Careers</Link> 
            </li>
            <li>
              <Link to="/news">News & insights</Link> 
            </li>
            <li>
              <Link to="/contact">Contact</Link> 
            </li>
          </ul>
        </div>
        <div>
          <h3>Our services</h3>
          <ul>
            {allServices.slice(0, 5).map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Contact</h3>
          <ul className="footer__contact">
            <li>
              <MapPin size={16} />
              {company.address}
            </li>
            <li>
              <Phone size={16} />
              <a href={`tel:${company.phone}`}>{company.phone}</a>
            </li>
            <li>
              <Mail size={16} />
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </li>
          </ul>
          <p className="footer__hours">{company.hours}</p>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container">
          <span>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </span>
          <span>Care with dignity. Support with purpose.</span>
        </div>
      </div>
    </footer>
  );
}
