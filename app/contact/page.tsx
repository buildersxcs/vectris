import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Ground } from "@/components/Ground";
import { Words } from "@/components/Words";
import { contactEmail } from "@/lib/content";
export const metadata: Metadata = { title: "Contact", description: "Tell Vectris about the place, the people and what has to stay on." };
export default function Contact() {
  return (
    <section className="contact">
      <div className="panel on-dark contact-side"><Ground preset="clay" field={0.7} /><h1 className="display"><Words>Start with the place</Words></h1><div data-quiet><p>Where is it, who lives or works there, and what has to stay on? We will start from that.</p><a href={`mailto:${contactEmail}`}>{contactEmail}</a></div></div>
      <ContactForm />
    </section>
  );
}
