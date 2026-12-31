import { services } from "../../data/site";
import SectionHeading from "../common/SectionHeading";
import ServiceCard from "./ServiceCard";
export default function ServicesGrid({ compact = false }) {
  const list = compact ? services.slice(0, 3) : services;
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <SectionHeading
          eyebrow="SUPPORT THAT FITS YOUR LIFE"
          title="A little help can mean a lot."
          description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Explore flexible care designed around real people and everyday life."
        />
        <div className="service-grid">
          {list.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
