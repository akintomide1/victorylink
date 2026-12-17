import { usePageMotion } from "../hooks/usePageMotion";
import { PageBanner } from "../components/common/PageBanner";
import { ContactForm } from "../components/common/ContactForm";
import { company } from "../data/site";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
export function ContactPage() {
 const ref=usePageMotion();
 return <div ref={ref}><PageBanner title="Let's start a conversation" subtitle="We are here to listen, answer your questions and help you explore support." image="https://images.unsplash.com/photo-1559234938-b60fff04894d?auto=format&fit=crop&w=1800&q=85"/><section className="section"><div className="container contact-layout"><aside className="contact-info" data-reveal><span className="eyebrow eyebrow--light">GET IN TOUCH</span><h2>We'd love to hear from you.</h2><p>Reach out to learn more about VictoryLink and the support options you are exploring.</p><div><MapPin/><span><strong>Address</strong>{company.address}</span></div><div><Phone/><span><strong>Phone</strong>{company.phone}</span></div><div><Mail/><span><strong>Email</strong>{company.email}</span></div><div><Clock/><span><strong>Hours</strong>{company.hours}</span></div></aside><div className="contact-panel" data-reveal><span className="eyebrow">SEND A MESSAGE</span><h2>How can we help?</h2><ContactForm/></div></div></section></div>
}