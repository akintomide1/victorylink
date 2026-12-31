import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../common/Reveal";
export default function ServiceCard({ service, index = 0 }) {
  return (
    <Reveal delay={index * 70} className="service-card" id={service.id}>
      <Link to={`/services#${service.id}`} className="service-card-link">
        <div className="service-card-image">
          <img src={service.image} alt="" loading="lazy" />
          <span className="service-count">0{index + 1}</span>
          <span className="service-arrow">
            <ArrowUpRight />
          </span>
        </div>
        <div className="service-card-copy">
          <h3>{service.title}</h3>
          <p>{service.description}</p>
          <span className="inline-link">
            Discover service <ArrowUpRight size={15} />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}
