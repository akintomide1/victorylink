import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { ServiceIcon } from "./ServiceIcon";
export function ServiceCard({ service }) {
  return (
    <article className="service-card" data-tilt>
      <ServiceIcon name={service.icon} />
      <span className="service-card__program">
        {service.program?.includes("Community") ? "CIH PROGRAM" : "FSW PROGRAM"}
      </span>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <Link to={`#`} className="text-link"> {/* /services/${service.slug} */}
        Explore service <ArrowUpRight size={16} />
      </Link>
    </article>
  );
}
