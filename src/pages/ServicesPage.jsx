import { usePageMotion } from "../hooks/usePageMotion";
import { PageBanner } from "../components/common/PageBanner";
import { SectionHeading } from "../components/common/SectionHeading";
import { ServiceCard } from "../components/common/ServiceCard";
import { CTASection } from "../components/sections/CTASection";
import { programs } from "../data/site";
export function ServicesPage() {
 const ref=usePageMotion();
 return <div ref={ref}><PageBanner title="Our Services" subtitle="Individualized support shaped around people's needs, strengths and goals." image="https://images.unsplash.com/photo-1576765608866-5b51046452a1?auto=format&fit=crop&w=1800&q=85"/>
 <section className="section"><div className="container"><SectionHeading eyebrow="PERSON-CENTERED SUPPORT" title="Explore how we can support you" text="Our services are organized around the two programmes outlined by VictoryLink. Availability and eligibility are determined through the relevant support plan and applicable programme requirements."/>
 {programs.map(program=><section className="program-section" key={program.id}><div className="program-section__heading"><span>{program.id.toUpperCase()} PROGRAMME</span><h2>{program.name}</h2><p>{program.intro}</p></div><div className="service-grid" data-stagger>{program.services.map(s=><ServiceCard key={`${program.id}-${s.slug}`} service={{...s,program:program.name}}/>)}</div></section>)}
 </div></section><CTASection title="Not sure where to start?" text="Talk with our team about your questions and the type of support you are exploring."/></div>
}